var scene, camera, renderer, controls;
var floorMesh;

// funcion init
function init() {

    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );

    camera.position.set(0, 2, 15);

    renderer = new THREE.WebGLRenderer();
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement);
    const pmremGen = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGen.fromScene(
        new THREE.RoomEnvironment()
    ).texture;

    // Luces (como estaban originalmente)
    push_ambiental_ligth(0x00FF00, 5.1);
    push_directional_light(5, 5, 5, 0, 0, 0, 0xFFFFFF, 2);
    push_directional_light(-5, -5, -5, 0, 0, 0, 0xFFFFFF, 1);

    createPiso();
    //createParedes();
    cargarModelo('objetos_3d/ballon_dor.glb',0,2,-3,  1,1,1);
    cargarModelo('objetos_3d/league_champions.glb',4,2,-0.4,  2,2,2);
    cargarModelo('objetos_3d/copa_america.glb',8,2,0,   1.5,1.5,1.5);
    cargarModelo('objetos_3d/botadeoro.glb',-4,2,-2,  1,1,1);
    cargarModelo('objetos_3d/fifa_club.glb',-8,2,0,   9,9,9);
    
    cargarModelo('objetos_3d/pedestal.glb',0,0,-3,   0.05,0.05,0.05);
    cargarModelo('objetos_3d/pedestal.glb',4,0,-2,   0.05,0.05,0.05);
    cargarModelo('objetos_3d/pedestal.glb',8,0,0,   0.05,0.05,0.05);
    cargarModelo('objetos_3d/pedestal.glb',-4,0,-2,   0.05,0.05,0.05);
    cargarModelo('objetos_3d/pedestal.glb',-8,0,0,   0.05,0.05,0.05);
    
    agregarTexto("TROFEOS DE LIONEL MESSI", -8, 10, -4);

    init_controls();
}

// funcion luces
function push_ambiental_ligth(color, intensity) {

    const light = new THREE.AmbientLight(color, intensity);
    scene.add(light);

}

function push_directional_light(px, py, pz, tx, ty, tz, color, intensity) {

    const light = new THREE.DirectionalLight(color, intensity);

    light.position.set(px, py, pz);
    light.target.position.set(tx, ty, tz);

    scene.add(light);
    scene.add(light.target);

}

// funcion para añadir objetos
function cargarModelo(archivo,x,y,z,l,m,n) {

    const loader = new THREE.GLTFLoader();

    loader.load(
        archivo,

        function (gltf) {

            const modelo = gltf.scene;
            modelo.position.set(x,y,z)
            modelo.scale.set(l, m, n);
            scene.add(modelo);

        }
    );
}

//funcion para gregar texto
function agregarTexto(texto, x, y, z) {

    const loader = new THREE.FontLoader();

    loader.load(
        'https://threejs.org/examples/fonts/helvetiker_regular.typeface.json',
        function(font) {

            const geometria = new THREE.TextGeometry(texto, {
                font: font,
                size: 1,
                height: 0.2
            });

            const material = new THREE.MeshStandardMaterial({
                color: 0xffffff
            });

            const mesh = new THREE.Mesh(geometria, material);

            mesh.position.set(x, y, z);

            scene.add(mesh);

        }
    );
}

// funcion para el piso
function createPiso() {

    const geometry = new THREE.PlaneGeometry(25, 25);
    geometry.rotateX(-Math.PI / 2);

    const material = new THREE.MeshLambertMaterial({
        color: 0xA9A9A9
    });

    floorMesh = new THREE.Mesh(geometry, material);

    floorMesh.position.set(0, 0, 0);

    scene.add(floorMesh);

}

// funcion para las paredes
function createParedes() {

    const muro = new THREE.MeshLambertMaterial({
        color: 0xff0000
    });

    const wallData = [
        { w: 25, h: 8, x: 0, y: 4, z: -12.5, ry: 0 },
        { w: 25, h: 8, x: 0, y: 4, z: 12.5, ry: Math.PI },
        { w: 25, h: 8, x: -12.5, y: 4, z: 0, ry: Math.PI / 2 },
        { w: 25, h: 8, x: 12.5, y: 4, z: 0, ry: -Math.PI / 2 }
    ];

    wallData.forEach(({ w, h, x, y, z, ry }) => {

        const geo = new THREE.PlaneGeometry(w, h);

        const mesh = new THREE.Mesh(geo, muro);

        mesh.position.set(x, y, z);
        mesh.rotation.y = ry;

        scene.add(mesh);

    });

}

// funcion para controles
function init_controls() {

    controls = new THREE.OrbitControls(
        camera,
        renderer.domElement
    );

    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enableZoom = true;
    controls.enablePan = true;

}

// funcion para animar
function animate() {

    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);

}

init();
animate();