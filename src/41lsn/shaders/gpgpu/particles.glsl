uniform float uTime;
uniform float uDeltaTime;
uniform sampler2D uBaseParticle;
uniform float uFlowFieldInfluence;
uniform float uFlowFieldStrength;
uniform float uFlowFieldFrequency;


#include ../includes/simplexNoise4d.glsl;

void main(){

    float time = uTime * 0.2;
    vec2 uv = gl_FragCoord.xy / resolution.xy;
    vec4 particle = texture(uParticles, uv);
    vec4 baseParticle = texture(uBaseParticle, uv);
    float flowInfluence = (0.5-uFlowFieldInfluence) * 2.0;
    float strength = simplexNoise4d(vec4(baseParticle.xyz *0.2, time + 1.0));
    strength = smoothstep(flowInfluence, 1.0, strength);
    vec3 flowField = vec3(
        simplexNoise4d(vec4(particle.xyz *uFlowFieldFrequency + 0.0, time)),
        simplexNoise4d(vec4(particle.xyz*uFlowFieldFrequency  + 1.0, time)),
        simplexNoise4d(vec4(particle.xyz*uFlowFieldFrequency  + 2.0, time))
    );
    flowField = normalize(flowField);
   
    if(particle.a >= 1.0) {
        particle.xyz = baseParticle.xyz;
        particle.a = mod(particle.a, 1.0);
    }
    else{
        particle.xyz += flowField * uDeltaTime * strength * uFlowFieldStrength;
        particle.a += uDeltaTime * 0.3;
    }
    gl_FragColor = particle;
}