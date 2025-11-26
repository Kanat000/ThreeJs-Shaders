uniform vec2 uResolution;
uniform float uSize;
uniform sampler2D uParticlesTexture;
attribute vec2 aParticleUV;
attribute vec3 aColor;

varying vec3 vColor;

void main()
{
    // Final position
    vec4 particle = texture(uParticlesTexture, aParticleUV);
    vec4 modelPosition = modelMatrix * vec4(particle.xyz, 1.0);
    vec4 viewPosition = viewMatrix * modelPosition;
    vec4 projectedPosition = projectionMatrix * viewPosition;
    gl_Position = projectedPosition;

    // Point size
    float scaleIn = smoothstep(0.0, 0.1, particle.a);
    float scaleOut = 1.0-smoothstep(0.7, 1.0, particle.a);
    float scale = min(scaleIn, scaleOut);
    gl_PointSize = scale * uSize * uResolution.y;
    gl_PointSize *= (1.0 / - viewPosition.z);

    // Varyings
    vColor = aColor;
}