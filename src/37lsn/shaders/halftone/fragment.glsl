uniform vec3 uColor;
uniform vec2 uResolution;


uniform vec3 uHalftoneLightColor;
uniform vec3 uHalftoneShadowColor;


uniform float uHalftoneLightGrid;
uniform float uHalftoneShadowGrid;
uniform vec2 uHalftoneLightRange;
uniform vec2 uHalftoneShadowRange;
uniform float uHalftoneLightPower;
uniform float uHalftoneShadowPower;

varying vec3 vNormal;
varying vec3 vPosition;

#include ../includes/ambientLight.glsl;
#include ../includes/directionalLight.glsl;


vec3 halftone(vec3 meshColor, vec3 color, vec3 lightPosition, vec3 position, vec3 normal, vec2 uResolution, vec2 range,float gridCount, float power){
    vec3 lightDirection = normalize(position - lightPosition);
    float intensity = dot(normal, lightDirection);
    float low = range.x;
    float high = range.y;
    intensity = smoothstep(low, high, intensity);
    vec2 halftoneUv = gl_FragCoord.xy/uResolution.y;
    halftoneUv = mod(halftoneUv*gridCount, vec2(1.0));
    float point = distance(halftoneUv, vec2(0.5));
    point = step(intensity * power, point);
    return mix(color, meshColor, point);
}

void main()
{
    vec3 viewDirection = normalize(vPosition - cameraPosition);
    vec3 normal = normalize(vNormal);
    vec3 color = uColor;
    
    vec3 light = vec3(0.0);
    vec3 dLightPosition  = vec3(100.0, 100.0, 0.0);
    light += ambientLight(vec3(1.0), 0.7);
    light += directionalLight(
        vec3(1.0, 1.0, 1.0), // Light color
        1.0,                 // Light intensity
        normal,              // Normal
        dLightPosition, // Light position
        viewDirection,       // View direction
        1.0                  // Specular power
    );
    
    color*=light;

    color = halftone(
        color,
        uHalftoneShadowColor, 
        dLightPosition,
        vPosition,
        normal,
        uResolution,
        uHalftoneShadowRange, 
        uHalftoneShadowGrid, 
        uHalftoneShadowPower
    );
    color = halftone(
        color,
        uHalftoneLightColor, 
        -dLightPosition,
        vPosition,
        normal,
        uResolution,
        uHalftoneLightRange, 
        uHalftoneLightGrid, 
        uHalftoneLightPower
    );
    // Final color
    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}