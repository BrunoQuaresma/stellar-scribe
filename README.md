# Overall considerations

I chose to use Node.js instead of Ruby because I have been working with JavaScript for the past five years and am not currently very familiar with Ruby. Additionally, Node.js does not handle terminal prompts particularly well without external libraries such as Inquirer. To keep the solution simple and focused, I added tests that cover the use cases described in the challenge documentation.

## Design considerations

- Import and formatting logic is abstracted to support multiple input and output strategies. In the future, users could import receipts from sources such as JSON files and format the output in different ways, including custom detail sets or multiple languages.
- The tax calculator is abstracted to allow support for multiple countries and tax rules.
- The tax calculator accepts configurable tax exemptions, making it possible to load exempt rules from a database or other external sources in the future.

## Improvements

- Use JSDoc to provide stronger typing and better documentation.
- Define clearer interfaces. This is more challenging in plain JavaScript due to the lack of native interface support, but it could be improved through stricter conventions or a migration to TypeScript.
