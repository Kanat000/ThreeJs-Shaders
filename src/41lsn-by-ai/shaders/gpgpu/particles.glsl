uniform float uTime;
uniform float uDeltaTime;
uniform sampler2D uBaseParticle;
uniform float uFlowFieldInfluence;
uniform float uFlowFieldStrength;
uniform float uFlowFieldFrequency;
uniform float uMouseState;
uniform vec3 uMouse;
uniform vec3 uMouseVelocity;
uniform float uHoverRadius;

#include ../includes/simplexNoise4d.glsl;

void main(){

    float time = uTime * 0.2;
    vec2 uv = gl_FragCoord.xy / resolution.xy;
    vec4 particle = texture(uParticles, uv);
    vec4 baseParticle = texture(uBaseParticle, uv);
    
    // Calculate flow field but don't apply it globally yet
    vec3 flowField = vec3(
        simplexNoise4d(vec4(particle.xyz * uFlowFieldFrequency + 0.0, time)),
        simplexNoise4d(vec4(particle.xyz * uFlowFieldFrequency + 1.0, time)),
        simplexNoise4d(vec4(particle.xyz * uFlowFieldFrequency + 2.0, time))
    );
    flowField = normalize(flowField);
   
    if(particle.a >= 1.0) {
        particle.xyz = baseParticle.xyz;
        particle.a = mod(particle.a, 1.0);
    }
    else{
        // Base movement (very slow or static if not influenced)
        // particle.xyz += flowField * uDeltaTime * strength * uFlowFieldStrength * 0.1; 
        
        if(uMouseState > 0.01) {
            float dist = distance(particle.xyz, uMouse);
            float radius = uHoverRadius;
            
            if(dist < radius) {
                float influence = (radius - dist) / radius; // 1 at center, 0 at edge
                influence = pow(influence, 2.0); // Non-linear falloff
                
                // Blend flow field with mouse velocity based on speed
                float velocityLen = length(uMouseVelocity);
                
                // Use only flow field for direction, ignoring mouse movement direction
                vec3 direction = flowField;
                
                // Speed still influenced by mouse speed
                float speed = velocityLen * 2.0 + uFlowFieldStrength;
                
                // Apply uMouseState as intensity multiplier for decay effect
                particle.xyz += direction * uDeltaTime * speed * influence * uMouseState;
            }
        }

        particle.a += uDeltaTime * 0.3;
    }
    gl_FragColor = particle;
}