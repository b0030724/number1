let c = 0
let a = 10
let mySprite = sprites.create(img`
    4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 
    4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 
    4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 
    4 4 4 4 b b b 4 4 4 4 b b b 4 4 
    4 4 4 4 b f b 4 4 4 4 b f b 4 4 
    4 4 4 4 b b b 4 4 4 4 b b b 4 4 
    4 4 4 4 4 4 b b b b b 4 4 4 4 4 
    4 4 4 4 4 4 b f b f b 4 4 4 4 4 
    4 4 4 4 4 4 b b b b b 4 4 4 4 4 
    4 4 4 4 4 4 b b f b b 4 4 4 4 4 
    4 4 4 4 4 4 b b b b b 4 4 4 4 4 
    4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 
    4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 
    4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 
    4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 
    4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 4 
    `, SpriteKind.Player)
mySprite.sayText("hello world")
for (let index = 0; index <= a - 1; index++) {
    mySprite.sayText(index)
    a = 0
    c = 0
    pause(200)
}
