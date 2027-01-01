// Writes custom-elements.json, which tells editors and Storybook the tags,
// attributes and slots. Everything comes from the `define()` calls and the
// prop types, so nothing is documented twice.
import { globSync, writeFileSync } from "node:fs";
import ts from "typescript";

const files = globSync("src/elements/*.ts");
const program = ts.createProgram(files, {
  strict: true,
  target: ts.ScriptTarget.ES2022,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  module: ts.ModuleKind.ESNext,
});
const checker = program.getTypeChecker();
const text = (symbol) =>
  ts.displayPartsToString(symbol.getDocumentationComment(checker));

const modules = [];
for (const file of files) {
  const source = program.getSourceFile(file);
  for (const statement of source.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    const { name, initializer } = statement.declarationList.declarations[0];
    if (initializer?.expression?.getText() !== "define") continue;

    const [tag, defaults] = initializer.arguments;
    const initial = new Map(
      defaults.properties.map((property) => [
        property.name.getText(),
        property.initializer.getText(),
      ]),
    );
    const props = checker
      .getTypeFromTypeNode(initializer.typeArguments[0])
      .getProperties()
      .map((symbol) => {
        const type = checker.getNonNullableType(
          checker.getTypeOfSymbol(symbol),
        );
        const value = initial.get(symbol.name);
        return {
          name: symbol.name,
          type: {
            text: checker.typeToString(
              type,
              undefined,
              ts.TypeFormatFlags.InTypeAlias | ts.TypeFormatFlags.NoTruncation,
            ),
          },
          description: text(symbol),
          ...(value !== "undefined" && { default: value }),
        };
      });
    const slots = ts
      .getJSDocTags(statement)
      .filter((tag) => tag.tagName.text === "slot")
      .map((tag) => {
        const [slot, ...words] = tag.comment.split(" ");
        return {
          name: slot === "default" ? "" : slot,
          description: words.join(" "),
        };
      });

    const path = file.replace(/^src(.*)\.ts$/, "dist$1.js");
    modules.push({
      kind: "javascript-module",
      path,
      declarations: [
        {
          kind: "class",
          customElement: true,
          name: name.text,
          tagName: tag.text,
          attributes: props.map((prop) => ({
            ...prop,
            name: prop.name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`),
            fieldName: prop.name,
          })),
          slots,
        },
      ],
      exports: [
        {
          kind: "custom-element-definition",
          name: tag.text,
          declaration: { name: name.text, module: path },
        },
      ],
    });
  }
}

writeFileSync(
  "dist/custom-elements.json",
  JSON.stringify({ schemaVersion: "1.0.0", modules }, null, 2),
);
