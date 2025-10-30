vec3 directionalLight(vec3 color, float intensity, vec3 lightPosition, vec3 vNormal, vec3 cameraPosition, vec3 position, float specularPower){
    vec3 normal = normalize(vNormal);
    vec3 lightDirection = normalize(lightPosition);
    vec3 cameraDirection = normalize(cameraPosition - position);
    float shading = dot(lightDirection, normal);
    shading = max(shading, 0.0);
    
    vec3 reflection = reflect(-lightDirection, normal);
    float specular = dot(reflection, cameraDirection);
    specular = max(specular, 0.0);
    specular = pow(specular, specularPower);
    return color * intensity * (shading + specular);
}