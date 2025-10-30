
varying vec2 vUv;
uniform  sampler2D uPerlinTexture;
uniform float uTime;


vec2 rotate2D(vec2 v, float a) {
	float s = sin(a);
	float c = cos(a);
	mat2 m = mat2(c, s, -s, c);
	return m * v;
}

void main(){
    vec3 newPosition = position;
    float twistPerlin  = texture(uPerlinTexture, vec2(0.5, uv.y * 0.15 - uTime * 0.008)).r;
    float angle = twistPerlin * 10.0;

    newPosition.xz = rotate2D(newPosition.xz, angle);
    

    vec2 windOffset = vec2(
        0.5 - texture(uPerlinTexture, vec2(0.25, uTime * 0.005)).r,
        0.5 - texture(uPerlinTexture, vec2(0.75, uTime * 0.005)).r
    );
    windOffset *= pow(uv.y, 2.0) * 10.0;
    newPosition.xz += windOffset;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
    vUv = uv;

}