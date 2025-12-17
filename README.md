# Overall considerations

I chose to use Node.js instead of Ruby because I have been working with JavaScript for the past five years and am not currently very familiar with Ruby. Given that, Node.js does not handle terminal prompts very well without additional libraries such as Inquirer. To keep the solution simple, I added tests that cover the use cases described in the challenge documentation.

## Technical considerations

In this challenge, determining whether a product is exempt is based primarily on a set of predefined keywords, and supporting additional products would require manually expanding this list. In a real system, we could improve this by using AI to classify product categories or by maintaining a more comprehensive database of exempt products.
