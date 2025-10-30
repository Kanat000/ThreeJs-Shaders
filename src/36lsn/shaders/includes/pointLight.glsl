vec3 pointLight(vec3 color, float intensity, vec3 lightPosition, vec3 vNormal, vec3 cameraPosition, vec3 position, float specularPower, float decayPower){
    vec3 normal = normalize(vNormal);
    vec3 lightDelta = lightPosition - position;
    float lightDistanse = length(lightDelta);
    vec3 lightDirection = normalize(lightDelta);
    vec3 cameraDirection = normalize(cameraPosition - position);
    float shading = dot(lightDirection, normal);
    shading = max(shading, 0.0);
    
    vec3 reflection = reflect(-lightDirection, normal);
    float specular = dot(reflection, cameraDirection);
    specular = max(specular, 0.0);
    specular = pow(specular, specularPower);

    float decay = 1.0 - lightDistanse * decayPower;
    decay = max(0.0, decay);
    return color * intensity * (shading + specular) * decay;
}