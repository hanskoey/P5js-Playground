# Preview
https://p5js-playground-sepia.vercel.app/


# BNUY
learning resource:
- https://www.youtube.com/watch?v=eE65ody9MdI
- https://www.youtube.com/watch?v=MA_aFQV9vss

photos used:
- https://www.freepik.com/free-vector/arcade-game-world-pixel-scene_4815143.htm#fromView=keyword&page=1&position=15&uuid=c380d83c-bfb8-4c1b-8b37-9d4dac78c955&query=Pixel+Background

## Update
**Controls and movement**
- Movement uses keyIsDown(), so holding A or D works even with Caps Lock or Shift on, and it doesn't get stuck if the window loses focus.
- The bunny can't walk off either edge of the screen.
- The walk animation only plays while you're moving, so it doesn't look like it's running in place.

**Gameplay**
- Catching a carrot adds to your score, and the carrot respawns at the top.
- The score and lives show on screen.
- Carrots start at different heights, so they don't arrive in one clump.
- There's a game over screen with a restart option (press R).

**Code structure**
- Settings like ground height, speed, gravity, and carrot count are constants at the top, so you can tune them in one place.
- Movement and physics live in update(), and draw() only draws, which makes the code easier to follow.
- Collision detection is a single overlaps() helper instead of a long inline check.
