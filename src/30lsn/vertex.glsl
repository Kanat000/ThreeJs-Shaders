
uniform float uSize;
uniform float uTime;
attribute float aScale;
attribute vec3 aRandomness;
varying vec3 vColor;

void main(){

    vec4 modelPosition = modelMatrix * vec4(position, 1.0);

    float angle = atan(modelPosition.x / modelPosition.z);
    float radius = length(modelPosition.xz);
    angle += uTime / (2.0 * radius);

    modelPosition.x = radius * sin(angle);
    modelPosition.z = radius * cos(angle);
    modelPosition.xyz += aRandomness;


    vec4 viewPosition = viewMatrix * modelPosition;
    vec4 projectionPosition = projectionMatrix * viewPosition;
    gl_Position = projectionPosition;


    gl_PointSize = uSize * aScale;
    
    gl_PointSize *= ( 1.0 / - viewPosition.z);
    vColor = color;
}