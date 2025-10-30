uniform vec3 uDepthColor;
uniform vec3 uSurfaceColor;
uniform float uColorOffset;
uniform float uColorMultiplier;

varying float vElevation;
varying vec3 vNormal;
varying vec3 vPosition;


#include ../includes/pointLight.glsl;

void main()
{
    float mixStrength = (vElevation + uColorOffset) * uColorMultiplier;
    vec3 color = mix(uDepthColor, uSurfaceColor, mixStrength);
    
    vec3 light = vec3(0.0);
    light += pointLight(
        vec3(1.0), 
        5.0, 
        vec3(0.0, 0.25, 0.0), // Light position
        vNormal, 
        cameraPosition, 
        vPosition, 
        30.0,
        0.95
    );
    color *= light;

    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}