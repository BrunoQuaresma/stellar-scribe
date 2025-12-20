# Overall considerations

I chose to use Node.js instead of Ruby because I have been working with JavaScript for the past five years and am currently less familiar with Ruby. Additionally, handling terminal prompts in Node.js typically requires external libraries such as Inquirer. To keep the solution simple and focused, I added tests that cover the use cases described in the challenge documentation.

## Design considerations

- Validate input during parsing.
- Designed with extensibility in mind.
- Parse and formatting logic is abstracted to support multiple input and output strategies. This enables future support for additional sources and formats, such as JSON and CSV.
- The tax calculator is abstracted to allow support for multiple countries and varying tax rules.
- The tax calculator accepts configurable tax exemptions, making it possible to load exemption rules from a database or other external sources in the future.

## Improvements

- Use JSDoc to provide stronger typing and clearer documentation.
- Define clearer interfaces. While this is more challenging in plain JavaScript due to the lack of native interface support, it could be improved through stricter conventions or a migration to TypeScript.
