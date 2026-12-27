import {parsers as typescript} from 'prettier/plugins/typescript';
import type {Parser} from 'prettier';
import ts from 'typescript';

const phases = new Set(['Arrange', 'Act', 'Assert']);

function separateSteps(source: string): string {
    const file = ts.createSourceFile('test.ts', source, ts.ScriptTarget.Latest, true);
    const offsets: number[] = [];

    function visit(node: ts.Node): void {
        if (ts.isBlock(node)) {
            const parent = node.parent;
            const call = parent.parent;

            if (
                (ts.isArrowFunction(parent) || ts.isFunctionExpression(parent)) &&
                ts.isCallExpression(call) &&
                call.arguments.includes(parent) &&
                /^test(?:\.(?:only|skip|fixme|fail))?$/.test(
                    call.expression.getText(file),
                )
            ) {
                for (const statement of node.statements.slice(1)) {
                    if (!ts.isExpressionStatement(statement)) {
                        continue;
                    }

                    const expression = statement.expression;

                    if (
                        !ts.isAwaitExpression(expression) ||
                        !ts.isCallExpression(expression.expression)
                    ) {
                        continue;
                    }

                    const step = expression.expression;
                    const label = step.arguments[0];

                    if (
                        step.expression.getText(file) !== 'test.step' ||
                        !label ||
                        !ts.isStringLiteral(label) ||
                        !phases.has(label.text)
                    ) {
                        continue;
                    }

                    const start = statement.getStart(file);
                    const lineStart = source.lastIndexOf('\n', start - 1) + 1;
                    const previousLine = source.slice(0, lineStart).split('\n').at(-2);

                    if (
                        lineStart > 0 &&
                        /^\s*$/.test(source.slice(lineStart, start)) &&
                        previousLine?.trim() &&
                        !/^\s*(?:\/\/|\/\*|\*)/.test(previousLine) &&
                        !previousLine.trimEnd().endsWith('*/')
                    ) {
                        offsets.push(lineStart);
                    }
                }
            }
        }

        ts.forEachChild(node, visit);
    }

    visit(file);

    return offsets
        .sort((a, b) => b - a)
        .reduce((text, offset) => {
            return text.slice(0, offset) + '\n' + text.slice(offset);
        }, source);
}

export const parsers = {
    typescript: {
        ...typescript.typescript,
        async preprocess(
            text: string,
            options: Parameters<NonNullable<Parser['preprocess']>>[1],
        ) {
            const source = typescript.typescript.preprocess
                ? await typescript.typescript.preprocess(text, options)
                : text;

            return separateSteps(source);
        },
    },
};
