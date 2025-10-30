varying vec2 vUv;

uniform vec3 uSurfaceColor;
uniform vec3 uDepthColor;
varying float vElevation;

void main() {
    
    vec3 mixed = mix(uDepthColor, uSurfaceColor, (vElevation + 0.08) * 10.0);
    gl_FragColor =  vec4(mixed, 1.0);
    

}