import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import GUI from 'lil-gui'
import { BoxGeometry, ConeGeometry } from 'three/webgpu'
import { Sky } from 'three/examples/jsm/Addons.js'

/**
 * Constants
 */
const FLOOR_ALPHA_MAP_PATH = 'textures/floor/alpha.jpg'
// Brown Mud
const FLOOR_ARM_PATH = 'textures/floor/brown-mud/brown-mud_arm_1k.jpg'
const FLOOR_COLOR_PATH = 'textures/floor/brown-mud/brown-mud_diff_1k.jpg'
const FLOOR_NORMAL_PATH = 'textures/floor/brown-mud/brown-mud_nor_gl_1k.jpg'
const FLOOR_DISPLACEMENT_PATH = 'textures/floor/brown-mud/brown-mud_disp_1k.jpg'
// Coast Sand
// const FLOOR_ARM_PATH = 'textures/floor/coast-sand/coast-sand_arm_1k.jpg'
// const FLOOR_COLOR_PATH = 'textures/floor/coast-sand/coast-sand_diff_1k.jpg'
// const FLOOR_NORMAL_PATH = 'textures/floor/coast-sand/coast-sand_nor_gl_1k.jpg'
// const FLOOR_DISPLACEMENT_PATH = 'textures/floor/coast-sand/coast-sand_disp_1k.jpg'

// White Sandstone
const WALL_COLOR_PATH =
    'textures/wall/white-sandstone/white-sandstone_diff_1k.jpg'
const WALL_ARM_PATH = 'textures/wall/white-sandstone/white-sandstone_arm_1k.jpg'
const WALL_NORMAL_PATH =
    'textures/wall/white-sandstone/white-sandstone_nor_gl_1k.jpg'

// Roof
const ROOF_COLOR_PATH =
    'textures/roof/clay-roof-tiles/clay-roof-tiles_diff_1k.jpg'
const ROOF_ARM_PATH = 'textures/roof/clay-roof-tiles/clay-roof-tiles_arm_1k.jpg'
const ROOF_NORMAL_PATH =
    'textures/roof/clay-roof-tiles/clay-roof-tiles_nor_gl_1k.jpg'

// Bush
const BUSH_COLOR_PATH = 'textures/bush/forest-leaves/forest-leaves_diff_1k.jpg'
const BUSH_ARM_PATH = 'textures/bush/forest-leaves/forest-leaves_arm_1k.jpg'
const BUSH_NORMAL_PATH =
    'textures/bush/forest-leaves/forest-leaves_nor_gl_1k.jpg'

// Grave
const GRAVE_COLOR_PATH =
    'textures/grave/plastered-stone/plastered-stone_diff_1k.jpg'
const GRAVE_ARM_PATH =
    'textures/grave/plastered-stone/plastered-stone_arm_1k.jpg'
const GRAVE_NORMAL_PATH =
    'textures/grave/plastered-stone/plastered-stone_nor_gl_1k.jpg'

// Door
const DOOR_COLOR_PATH = 'textures/door/color.jpg'
const DOOR_ALPHA_PATH = 'textures/door/alpha.jpg'
const DOOR_AO_PATH = 'textures/door/ambientOcclusion.jpg'
const DOOR_HEIGHT_PATH = 'textures/door/height.jpg'
const DOOR_NORMAL_PATH = 'textures/door/normal.jpg'
const DOOR_METALNESS_PATH = 'textures/door/metalness.jpg'
const DOOR_ROUGHNESS_PATH = 'textures/door/roughness.jpg'

/**
 * Base
 */
// Debug
const gui = new GUI()

// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

/**
 * Textures
 */
const textureLoader = new THREE.TextureLoader()

// Floor
const floorAlphaTexture = textureLoader.load(FLOOR_ALPHA_MAP_PATH)
const floorColorTexture = textureLoader.load(FLOOR_COLOR_PATH)
const floorARMTexture = textureLoader.load(FLOOR_ARM_PATH)
const floorNormalTexture = textureLoader.load(FLOOR_NORMAL_PATH)
const floorDisplacementTexture = textureLoader.load(FLOOR_DISPLACEMENT_PATH)

floorColorTexture.colorSpace = THREE.SRGBColorSpace

floorColorTexture.repeat.set(8, 8)
floorARMTexture.repeat.set(8, 8)
floorNormalTexture.repeat.set(8, 8)
floorDisplacementTexture.repeat.set(8, 8)

floorColorTexture.wrapS = THREE.RepeatWrapping
floorARMTexture.wrapS = THREE.RepeatWrapping
floorNormalTexture.wrapS = THREE.RepeatWrapping
floorDisplacementTexture.wrapS = THREE.RepeatWrapping

floorColorTexture.wrapT = THREE.RepeatWrapping
floorARMTexture.wrapT = THREE.RepeatWrapping
floorNormalTexture.wrapT = THREE.RepeatWrapping
floorDisplacementTexture.wrapT = THREE.RepeatWrapping

// Wall
const wallColorTexture = textureLoader.load(WALL_COLOR_PATH)
const wallARMTexture = textureLoader.load(WALL_ARM_PATH)
const wallNormalTexture = textureLoader.load(WALL_NORMAL_PATH)

wallColorTexture.colorSpace = THREE.SRGBColorSpace

// Roof
const roofColorTexture = textureLoader.load(ROOF_COLOR_PATH)
const roofARMTexture = textureLoader.load(ROOF_ARM_PATH)
const roofNormalTexture = textureLoader.load(ROOF_NORMAL_PATH)

roofColorTexture.repeat.set(3, 1)
roofARMTexture.repeat.set(3, 1)
roofNormalTexture.repeat.set(3, 1)

roofColorTexture.wrapS = THREE.RepeatWrapping
roofARMTexture.wrapS = THREE.RepeatWrapping
roofNormalTexture.wrapS = THREE.RepeatWrapping

roofColorTexture.colorSpace = THREE.SRGBColorSpace

// Bush
const bushColorTexture = textureLoader.load(BUSH_COLOR_PATH)
const bushARMTexture = textureLoader.load(BUSH_ARM_PATH)
const bushNormalTexture = textureLoader.load(BUSH_NORMAL_PATH)

bushColorTexture.repeat.set(2, 1)
bushARMTexture.repeat.set(2, 1)
bushNormalTexture.repeat.set(2, 1)

bushColorTexture.wrapS = THREE.RepeatWrapping
bushARMTexture.wrapS = THREE.RepeatWrapping
bushNormalTexture.wrapS = THREE.RepeatWrapping

bushColorTexture.colorSpace = THREE.SRGBColorSpace

// Grave
const graveColorTexture = textureLoader.load(GRAVE_COLOR_PATH)
const graveARMTexture = textureLoader.load(GRAVE_ARM_PATH)
const graveNormalTexture = textureLoader.load(GRAVE_NORMAL_PATH)

graveColorTexture.repeat.set(0.3, 0.4)
graveARMTexture.repeat.set(0.3, 0.4)
graveNormalTexture.repeat.set(0.3, 0.4)

graveColorTexture.colorSpace = THREE.SRGBColorSpace

// Door
const doorColorTexture = textureLoader.load(DOOR_COLOR_PATH)
const doorAlphaTexture = textureLoader.load(DOOR_ALPHA_PATH)
const doorAmbientOcclusionTexture = textureLoader.load(DOOR_AO_PATH)
const doorHeightTexture = textureLoader.load(DOOR_HEIGHT_PATH)
const doorNormalTexture = textureLoader.load(DOOR_NORMAL_PATH)
const doorMetalnessTexture = textureLoader.load(DOOR_METALNESS_PATH)
const doorRoughnessTexture = textureLoader.load(DOOR_ROUGHNESS_PATH)

doorColorTexture.colorSpace = THREE.SRGBColorSpace

/**
 * Materials
 */
const material = new THREE.MeshStandardMaterial()

/**
 * Floor
 */
const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 20, 100, 100),
    new THREE.MeshStandardMaterial({
        transparent: true,
        alphaMap: floorAlphaTexture,
        map: floorColorTexture,
        aoMap: floorARMTexture,
        roughnessMap: floorARMTexture,
        metalnessMap: floorARMTexture,
        normalMap: floorNormalTexture,
        displacementMap: floorDisplacementTexture,
        displacementScale: 0.3,
        displacementBias: -0.1
    })
)
floor.rotation.x = -Math.PI * 0.5
scene.add(floor)

/**
 * House
 */
// House Group
const house = new THREE.Group()
scene.add(house)

// Walls
const walls = new THREE.Mesh(
    new BoxGeometry(4, 2.5, 4),
    new THREE.MeshStandardMaterial({
        map: wallColorTexture,
        aoMap: wallARMTexture,
        roughnessMap: wallARMTexture,
        metalnessMap: wallARMTexture,
        normalMap: wallNormalTexture
    })
)
walls.position.y = 1.25
house.add(walls)

// Roof
const roof = new THREE.Mesh(
    new ConeGeometry(3.4, 1.2, 4),
    new THREE.MeshStandardMaterial({
        map: roofColorTexture,
        aoMap: roofARMTexture,
        roughnessMap: roofARMTexture,
        metalnessMap: roofARMTexture,
        normalMap: roofNormalTexture
    })
)
roof.position.y = 2.5 + 0.5
roof.rotation.y = Math.PI * 0.25
house.add(roof)

// Door
const door = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 2, 100, 100),
    new THREE.MeshStandardMaterial({
        map: doorColorTexture,
        transparent: true,
        alphaMap: doorAlphaTexture,
        aoMap: doorAmbientOcclusionTexture,
        displacementMap: doorHeightTexture,
        displacementScale: 0.2,
        displacementBias: -0.1,
        normalMap: doorNormalTexture,
        metalnessMap: doorMetalnessTexture,
        roughnessMap: doorRoughnessTexture
    })
)
gui.add(door.material, 'displacementScale').min(0).max(1).step(0.001)
gui.add(door.material, 'displacementBias').min(-1).max(1).step(0.001)

door.position.y = 1
door.position.z = 2 + 0.01
house.add(door)

// Bushes
const bushGeometry = new THREE.SphereGeometry(1, 16, 16)
const bushMaterial = new THREE.MeshStandardMaterial({
    color: '#ccffcc',
    map: bushColorTexture,
    aoMap: bushARMTexture,
    roughnessMap: bushARMTexture,
    metalnessMap: bushARMTexture,
    normalMap: bushNormalTexture
})

const bush1 = new THREE.Mesh(bushGeometry, bushMaterial)
bush1.scale.set(0.45, 0.5, 0.5)
bush1.position.set(-2.1, 0.1, 0.7)
bush1.rotation.x = -0.75

const bush2 = new THREE.Mesh(bushGeometry, bushMaterial)
bush2.scale.set(0.25, 0.25, 0.25)
bush2.position.set(-2, 0.1, 1.25)
bush2.rotation.x = -0.75

const bush3 = new THREE.Mesh(bushGeometry, bushMaterial)
bush3.scale.set(0.4, 0.4, 0.4)
bush3.position.set(-2.1, 0.1, -0.9)
bush3.rotation.x = -0.75

const bush4 = new THREE.Mesh(bushGeometry, bushMaterial)
bush4.scale.set(0.15, 0.15, 0.15)
bush4.position.set(-2.3, 0.05, -1.3)
bush4.rotation.x = -0.75

const bush5 = new THREE.Mesh(bushGeometry, bushMaterial)
bush5.scale.set(0.45, 0.5, 0.5)
bush5.position.set(-0.8, 0.15, 2.1)
bush5.rotation.x = -0.75

const bush6 = new THREE.Mesh(bushGeometry, bushMaterial)
bush6.scale.set(0.25, 0.25, 0.25)
bush6.position.set(-1.2, 0, 2.2)
bush6.rotation.x = -0.75

const bush7 = new THREE.Mesh(bushGeometry, bushMaterial)
bush7.scale.set(0.4, 0.4, 0.4)
bush7.position.set(0.8, 0.15, 2)
bush7.rotation.x = -0.75

const bush8 = new THREE.Mesh(bushGeometry, bushMaterial)
bush8.scale.set(0.25, 0.25, 0.25)
bush8.position.set(1.25, 0.1, 2.1)
bush8.rotation.x = -0.75

house.add(bush1, bush2, bush3, bush4, bush5, bush6, bush7, bush8)

const graveGeometry = new THREE.BoxGeometry(0.6, 0.8, 0.2)
const graveMaterial = new THREE.MeshStandardMaterial({
    map: graveColorTexture,
    aoMap: graveARMTexture,
    roughnessMap: graveARMTexture,
    metalnessMap: graveARMTexture,
    normalMap: graveNormalTexture
})

const graves = new THREE.Group()
scene.add(graves)

// 30 Grave
for (let i = 0; i < 30; i++) {
    //  Position
    const angle = Math.random() * Math.PI * 2
    const radius = 3 + Math.random() * 4
    const x = Math.sin(angle) * radius
    const z = Math.cos(angle) * radius

    //  Mesh
    const grave = new THREE.Mesh(graveGeometry, graveMaterial)
    grave.position.x = x
    grave.position.y = Math.random() * 0.4
    grave.position.z = z
    grave.rotation.x = (Math.random() - 0.5) * 0.4
    grave.rotation.y = (Math.random() - 0.5) * 0.4
    grave.rotation.z = (Math.random() - 0.5) * 0.4

    // Add to graves group
    graves.add(grave)
}

/**
 * Ghosts
 */
const ghost1 = new THREE.PointLight('#8800ff', 6)
const ghost2 = new THREE.PointLight('#ff0088', 6)
const ghost3 = new THREE.PointLight('#ff0000', 6)
scene.add(ghost1, ghost2, ghost3)

/**
 * Lights
 */
// Ambient Light
const ambientLight = new THREE.AmbientLight('#86cdff', 0.275)
scene.add(ambientLight)

// Directional Light
const directionalLight = new THREE.DirectionalLight('#90ccf7', 1)
directionalLight.position.set(3, 2, -8)
scene.add(directionalLight)

// Door Lights
const doorLight = new THREE.PointLight('#cc2f13', 5)
doorLight.position.set(0, 2, 2.6)
house.add(doorLight)

/**
 * Window Sizes
 */
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener('resize', () => {
    // Update sizes
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(
    75,
    sizes.width / sizes.height,
    0.1,
    100
)
camera.position.x = 4
camera.position.y = 2
camera.position.z = 6
scene.add(camera)

// Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

/**
 * Shadows
 */
// Renderer
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFShadowMap

// Cast and Receive
directionalLight.castShadow = true
ghost1.castShadow = true
ghost2.castShadow = true
ghost3.castShadow = true

walls.castShadow = true
walls.receiveShadow = true
roof.castShadow = true
floor.receiveShadow = true

for (const grave of graves.children) {
    grave.castShadow = true
    grave.receiveShadow = true
}

// Mapping
directionalLight.shadow.mapSize.width = 256
directionalLight.shadow.mapSize.height = 256
directionalLight.shadow.camera.top = 8
directionalLight.shadow.camera.right = 8
directionalLight.shadow.camera.bottom = -8
directionalLight.shadow.camera.left = -8
directionalLight.shadow.camera.near = 1
directionalLight.shadow.camera.far = 20

ghost1.shadow.mapSize.width = 256
ghost1.shadow.mapSize.height = 256
ghost1.shadow.camera.far = 10

ghost2.shadow.mapSize.width = 256
ghost2.shadow.mapSize.height = 256
ghost2.shadow.camera.far = 10

ghost3.shadow.mapSize.width = 256
ghost3.shadow.mapSize.height = 256
ghost3.shadow.camera.far = 10

/**
 * Sky
 */
const sky = new Sky()
sky.scale.set(100, 100, 100)
scene.add(sky)

sky.material.uniforms['turbidity'].value = 10
sky.material.uniforms['rayleigh'].value = 3
sky.material.uniforms['mieCoefficient'].value = 0.1
sky.material.uniforms['mieDirectionalG'].value = 0.95
sky.material.uniforms['sunPosition'].value.set(0.3, -0.038, -0.95)

/**
 * Fog
 */
// scene.fog = new THREE.Fog('#ff0000', 1, 13)
scene.fog = new THREE.FogExp2('#04343f', 0.1)

/**
 * Animate
 */
const timer = new THREE.Timer()

const tick = () => {
    // Timer
    timer.update()
    const elapsedTime = timer.getElapsed()

    // Ghost Movement
    const ghost1Angle = elapsedTime * 0.4
    ghost1.position.x = Math.cos(ghost1Angle) * 4
    ghost1.position.y =
        Math.sin(ghost1Angle) *
        Math.sin(ghost1Angle * 2.34) *
        Math.sin(ghost1Angle * 3.45)
    ghost1.position.z = Math.sin(ghost1Angle) * 4

    const ghost2Angle = -elapsedTime * 0.5
    ghost2.position.x = Math.cos(ghost2Angle) * 5
    ghost2.position.y =
        Math.sin(ghost2Angle) *
        Math.sin(ghost2Angle * 2.34) *
        Math.sin(ghost2Angle * 3.45)
    ghost2.position.z = Math.sin(ghost2Angle) * 5

    const ghost3Angle = -elapsedTime * 0.2
    ghost3.position.x = Math.cos(ghost3Angle) * 6
    ghost3.position.y =
        Math.sin(ghost3Angle) *
        Math.sin(ghost3Angle * 2.34) *
        Math.sin(ghost3Angle * 3.45)
    ghost3.position.z = Math.sin(ghost3Angle) * 6

    // Update controls
    controls.update()

    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()
