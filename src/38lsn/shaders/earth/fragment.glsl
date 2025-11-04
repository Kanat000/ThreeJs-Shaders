varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vPosition;

uniform sampler2D uDayTexture;
uniform sampler2D uNightTexture;
uniform sampler2D uSpecularCloudsTexture;
uniform sampler2D uPerlinTexture;
uniform vec3 uSunPosition;
uniform vec3 uAtmosphereDayColor;
uniform vec3 uAtmosphereTwilightColor;
uniform float uTime;

void main()
{
    vec3 viewDirection = normalize(vPosition - cameraPosition);
    vec3 normal = normalize(vNormal);
    vec3 color = vec3(vUv, 1.0);

    vec3 sunPosition = uSunPosition;
    vec3 sunDirection = normalize(sunPosition);
    float sunOrientation = dot(sunDirection, normal);

    float dayNightCoef = smoothstep(-0.25, 0.5, sunOrientation);
    vec3 dayColor = texture(uDayTexture, vUv).rgb;
    vec3 nightColor = texture(uNightTexture, vUv).rgb;
    float perlin = texture(uPerlinTexture, vec2(0.5, uTime*0.01)).r;
    vec2 cloudvUv = vec2(vUv.x+uTime*(-0.002), vUv.y);
    vec3 cloudColor = texture(uSpecularCloudsTexture, cloudvUv).rgb;
    vec3 earthSpecular = texture(uSpecularCloudsTexture, vUv).rgb;
    
    float cloudMix = smoothstep(0.0, 0.8, cloudColor.g*dayNightCoef);
    color = mix(nightColor, dayColor, dayNightCoef);
    color += mix(color, vec3(1.0), cloudMix);

    //Fresnel
    float fresnel = dot(normal, viewDirection)+1.0;
    // fresnel = smoothstep(-0.5, 1.5, fresnel);
    fresnel = pow(fresnel, 2.0);

    // color = vec3(fresnel);
    //Atmosphere
    float atmosphereDayNightCoef = smoothstep(-0.5, 1.0, sunOrientation);
    vec3 atmosphereColor = mix(uAtmosphereTwilightColor,uAtmosphereDayColor, atmosphereDayNightCoef);
    color = mix(color, atmosphereColor, fresnel*atmosphereDayNightCoef);
    
    //Specular
    vec3 reflection = reflect(sunDirection, normal);
    vec3 reflectionDirection = normalize(reflection);
    float specular = dot(reflectionDirection, viewDirection);
    specular = max(specular, 0.0);
    specular = pow(specular, 30.0);
    specular*=earthSpecular.r;
     vec3 specularColor = mix(vec3(1.0), atmosphereColor, fresnel);

    color += specular * specularColor; 

    // Final color
    gl_FragColor = vec4(color, 1.0);
    
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}