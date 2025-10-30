
uniform float uTime;

varying vec2 vUv;

void main()
{
    float frequency = mod(uTime, 20.0) - 10.0;
    vec4 modelPosition = modelMatrix * vec4(position, 1.0);
    modelPosition.z += sin(modelPosition.x*5.0 - uTime/2.0)*0.1;
    modelPosition.z += sin(modelPosition.y*2.0 - uTime/2.0)*0.05;
    vec4 viewPosition = viewMatrix * modelPosition;
    vec4 projectedPosition = projectionMatrix * viewPosition;
    
    gl_Position = projectedPosition;
    vUv = uv;
}