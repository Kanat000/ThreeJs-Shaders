uniform vec2 uResolution;
uniform float uSize;
uniform float uProgress;
uniform vec3 uColorA;
uniform vec3 uColorB;

attribute vec3 aTargetPosition;
attribute float aSize;
attribute float aTargetSize;


varying vec3 vColor;


#include ../includes/simplexNoise3d.glsl;

void main()
{
    // Final position
    float noiseOrigin = simplexNoise3d(position * 0.2);
    float noiseTarget = simplexNoise3d(aTargetPosition * 0.2);
    float noise = mix(noiseOrigin, noiseTarget, uProgress);
    noise = smoothstep(-1.0, 1.0, noise);

    float duration = 0.4;
    float delay = (1.0-duration)*noise;
    float end = delay + duration;
    float progress = smoothstep(delay, end, uProgress);

    vec3 newPosition=mix(position, aTargetPosition, progress);
    vec4 modelPosition = modelMatrix * vec4(newPosition, 1.0);
    vec4 viewPosition = viewMatrix * modelPosition;
    vec4 projectedPosition = projectionMatrix * viewPosition;
    gl_Position = projectedPosition;

    float size = mix(aSize, aTargetSize, progress);

    vColor = mix(uColorA, uColorB, noise);
    // Point size
    gl_PointSize = uSize * size * uResolution.y;
    gl_PointSize *= (1.0 / - viewPosition.z);
}