
uniform sampler2D uPerlinTexture; 
uniform float uTime;
varying vec2 vUv;

void main(){
    vec2 noiseUv = vUv;
    noiseUv.x *= 0.5;
    noiseUv.y *= 0.3;
    noiseUv.y -= uTime * 0.05;
    float noise = texture(uPerlinTexture, noiseUv).r;

    noise =  smoothstep(0.4, 1.0, noise);


    noise *= smoothstep(0.0, 0.1, vUv.x);
    noise *= smoothstep(1.0, 0.9, vUv.x);
    noise *= smoothstep(0.0, 0.1, vUv.y);
    noise *= smoothstep(1.0, 0.4, vUv.y);

    gl_FragColor = vec4(0.6, 0.3, 0.2, noise);
    // gl_FragColor = vec4(1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
} 