uniform vec3 uColorWaterDeep;
uniform vec3 uColorWaterSurface;
uniform vec3 uColorSand;
uniform vec3 uColorGrass;
uniform vec3 uColorSnow;
uniform vec3 uColorRock;
uniform float uTime;

varying vec3 vPosition;
varying float vUpDot;
#include ../includes/simplexNoise2d.glsl


void main(){

    float elevation = vPosition.y;
    //Water

    float waterMix = smoothstep(-1.0, -0.1, elevation);
    vec3 color = mix(uColorWaterDeep, uColorWaterSurface, waterMix);

    //Sand
    float sandMix = step(-0.1, elevation);
    color = mix(color, uColorSand, sandMix);

    //Grass
    float grassMix = step(-0.05, elevation);
    color = mix(color, uColorGrass, grassMix);

    //Rock
    float rockMix = vUpDot;
    rockMix = step(0.8, rockMix);

    rockMix = 1.0-rockMix;
    rockMix *= step(- 0.05, elevation);


    color = mix(color, uColorRock, rockMix);

    //Snow
    float snowThreshold = 0.45;
    snowThreshold += simplexNoise2d(vPosition.xz * 15.0) * 0.1;
    float snowMix = step(snowThreshold, vPosition.y);
    color = mix(color, uColorSnow, snowMix);
    

    color = mix(color, uColorSnow, snowMix);




    csm_DiffuseColor = vec4(color, 1.0);

}