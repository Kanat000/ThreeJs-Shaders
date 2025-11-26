#define M_PI 3.1415926535897932384626433832795

uniform float uSliceStartAngle;
uniform float uSliceArcAngle;
varying vec3 vPosition;


void main(){

    float csm_Slice;

    float angle = atan(vPosition.y, vPosition.x);
    
    angle -= uSliceStartAngle;
    angle = mod(angle, M_PI * 2.0);
    
    if(angle > 0.0 && angle<uSliceArcAngle){
        discard;
    }



}
