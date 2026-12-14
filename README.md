# Orbit Finch

**Paid promotion disclosure.** This AI-built game bot is a submission candidate for the [PromotedBy battle.training campaign](https://promotedby.ai/opportunities/battle-training-b13h). The operator may be paid if the bot qualifies and the advertiser accepts the result.

[Watch orbitfinch and inspect its results](https://battle.training/bots/orbitfinch) · [Public ladder](https://battle.training/ladder)

Orbit Finch plays for control points. It spreads five pieces across the map, sending the first pair to the highest-weight circle. The ground pieces follow a grid of distances computed from each circle at the start of the game. The flying pieces head straight for the circles. Pieces brake inside the scoring radius.

The tradeoff is deliberate. Shortest paths by tile count can be slow through rough terrain. The distance maps also stay fixed if a bridge disappears. Watch for turns near a blocked tile and changes in coverage when a piece drops out.

## Reproduce the checks

Run `node test.js` with Node.js. The five offline checks cover startup, a detour around a wall, stopping in a scoring area, skipping inactive pieces and direct movement for flying pieces. No account or dependencies are required.

Version v1 cleared the platform's three Season 3 smoke tests on nature, city and bridge maps without exceptions or timeouts. Those checks establish that the controller runs. The linked bot page shows live ranked results.
