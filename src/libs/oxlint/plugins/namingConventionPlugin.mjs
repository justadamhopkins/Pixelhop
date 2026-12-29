const PREFIXES = {
  TSInterfaceDeclaration: { kind: 'Interface', prefix: 'I' },
  TSTypeAliasDeclaration: { kind: 'Type alias', prefix: 'T' },
  TSEnumDeclaration: { kind: 'Enum', prefix: 'E' },
};

const rule = {
  meta: {
    type: 'suggestion',
    messages: {
      invalid:
        '{{kind}} name `{{name}}` must be PascalCase and start with `{{prefix}}` followed by an uppercase letter',
    },
  },
  create(context) {
    const check = node => {
      const { kind, prefix } = PREFIXES[node.type];
      const { name } = node.id;
      if (!new RegExp(`^${prefix}[A-Z][a-zA-Z0-9]*$`).test(name)) {
        context.report({
          node: node.id,
          messageId: 'invalid',
          data: { kind, name, prefix },
        });
      }
    };
    return Object.fromEntries(Object.keys(PREFIXES).map(type => [type, check]));
  },
};

export default {
  meta: { name: 'naming' },
  rules: { 'type-prefix': rule },
};
