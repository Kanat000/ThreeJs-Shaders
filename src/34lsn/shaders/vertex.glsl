uniform float uSize;
uniform vec2 uResolution;
uniform float uProgress;
attribute float aScale;

float remap(float v, float vmin, float vmax, float dmin, float dmax){
    float delta = (v-vmin)*(dmax-dmin) / (vmax-vmin);
    return vmin+delta;
}

float remapWithClamp(float v, float vmin, float vmax, float dmin, float dmax){
    return clamp(remap(v,vmin,vmax,dmin,dmax), dmin, dmax);
}

void main(){
    vec3 newPosition = position;
    float explodingProgress = remapWithClamp(uProgress, 0.0, 0.125, 0.0, 1.0);
    explodingProgress *= 1.0-pow(1.0-explodingProgress, 3.0);
    newPosition *= explodingProgress;

    float fallingProgress = remapWithClamp(uProgress, 0.125, 1.0, 0.0, 1.0);
    fallingProgress = 1.0-pow(1.0-fallingProgress, 3.0);
    newPosition.y -= fallingProgress  * 0.25;
    
    
    vec4 modelPosition = modelMatrix * vec4(newPosition, 1.0);
    vec4 viewPosition = viewMatrix * modelPosition;
    vec4 projectionPosition = projectionMatrix * viewPosition;
    gl_Position = projectionPosition;


    float scalingUpProgress = remap(uProgress, 0.0, 0.125, 0.0, 1.0);
    float scalingDownProgress = remap(uProgress, 0.125, 1.0, 1.0, 0.0);

    float scalingProgress = min(scalingUpProgress, scalingDownProgress) + 0.7;
    scalingProgress = clamp(scalingProgress, 0.0, 1.0);
    
    float twinklingProgress = remapWithClamp(uProgress, 0.4, 1.0, 0.0, 1.0);
    float sizeTwinkling = sin(uProgress * 30.0) * 0.5 + 0.5;
    sizeTwinkling = 1.0 -sizeTwinkling * twinklingProgress;

    gl_PointSize = uSize * uResolution.y * scalingProgress * sizeTwinkling * aScale;

    gl_PointSize *= 1.0 / - viewPosition.z;
}