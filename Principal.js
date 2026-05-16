var teclaArriba, teclaAbajo, teclaDerecha, teclaIzquierda;
var persona, fondoJuego;


var juego = new Phaser.Game(800, 600, Phaser.CANVAS, 'bloque_juego');

var estadoPrincipal = {
    
    preload: function () {
        juego.load.image('fondo', 'img/fondo.jpg');
        
        juego.load.spritesheet('personas', 'img/persona3.png', 64, 64); 
    },

    create: function () {
        
        fondoJuego = juego.add.tileSprite(0, 0, 800, 600, 'fondo');
        
        
        fondoJuego.tileScale.setTo(1, 1);

        persona = juego.add.sprite(juego.width / 2, juego.height / 2, 'personas');
        persona.anchor.setTo(0.5);
        

        teclaDerecha  = juego.input.keyboard.addKey(Phaser.Keyboard.RIGHT);
        teclaIzquierda = juego.input.keyboard.addKey(Phaser.Keyboard.LEFT);
        teclaArriba   = juego.input.keyboard.addKey(Phaser.Keyboard.UP);
        teclaAbajo    = juego.input.keyboard.addKey(Phaser.Keyboard.DOWN);

        juego.input.keyboard.addKeyCapture(Phaser.Keyboard.UP);

        juego.physics.startSystem(Phaser.Physics.ARCADE);
        juego.physics.arcade.enable(persona);
        persona.body.collideWorldBounds = true;

        persona.animations.add('abajo',     [0,  1,  2,  3], 10, true);
        persona.animations.add('izquierda', [4,  5,  6,  7], 10, true);
        persona.animations.add('derecha',   [8,  9, 10, 11], 10, true);
        persona.animations.add('arriba',    [12, 13, 14, 15], 10, true);

        persona.frame = 0;
    },

    update: function () {
        var moving = false;

        if (teclaDerecha.isDown)  { persona.x += 2; moving = true; }
        if (teclaIzquierda.isDown){ persona.x -= 2; moving = true; }
        if (teclaArriba.isDown)   { persona.y -= 2; moving = true; }
        if (teclaAbajo.isDown)    { persona.y += 2; moving = true; }

        if (teclaArriba.isDown) {
            persona.animations.play('arriba');
        } else if (teclaDerecha.isDown) {
            persona.animations.play('derecha');
        } else if (teclaIzquierda.isDown) {
            persona.animations.play('izquierda');
        } else if (teclaAbajo.isDown) {
            persona.animations.play('abajo');
        }

        if (!moving) {
            persona.animations.stop();
            persona.frame = 0;
        }
    }
};

juego.state.add('principal', estadoPrincipal);
juego.state.start('principal');