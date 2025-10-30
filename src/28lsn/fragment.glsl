precision mediump float;

varying vec2 vUv;


float random(vec2 st)
{
    return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
}

void main() {
    // // Pattern 3
	// gl_FragColor =  vec4(vUv.x, vUv.x, vUv.x, 1.0);


    // // Pattern 4
	// gl_FragColor =  vec4(vUv.y, vUv.y, vUv.y, 1.0);

    // // Pattern 5
    // float strength = 1.0 - vUv.y;
	// gl_FragColor =  vec4(strength, strength, strength, 1.0);

    // // Pattern 6
    // float strength = vUv.y*10.0;
	// gl_FragColor =  vec4(strength, strength, strength, 1.0);

    // // Pattern 7
    // float strength = mod(vUv.y*10.0, 1.0);
	// gl_FragColor =  vec4(strength, strength, strength, 1.0);

    // // Pattern 8
    // float strength = step(0.5, mod(vUv.y*10.0, 1.0));
	// gl_FragColor =  vec4(strength, strength, strength, 1.0);

    // // Pattern 9
    // float strength = step(0.8, mod(vUv.y*10.0, 1.0));
	// gl_FragColor =  vec4(strength, strength, strength, 1.0);


    // Pattern 10
    // float strength = step(0.8, mod(vUv.x*10.0, 1.0));
	// gl_FragColor =  vec4(strength, strength, strength, 1.0);

    // // Pattern 11
    // float strengthX = step(0.8, mod(vUv.x*10.0, 1.0));
    // float strengthY = step(0.8, mod(vUv.y*10.0, 1.0));
    // float strength = strengthX + strengthY;
	// gl_FragColor =  vec4(strength, strength, strength, 1.0);

    // // Pattern 12
    // float strengthX = step(0.8, mod(vUv.x*10.0, 1.0));
    // float strengthY = step(0.8, mod(vUv.y*10.0, 1.0));
    // float strength = strengthX * strengthY;
	// gl_FragColor =  vec4(strength, strength, strength, 1.0);


    // // Pattern 13
    // float strengthX = step(0.3, mod(vUv.x*10.0, 1.0));
    // float strengthY = step(0.8, mod(vUv.y*10.0, 1.0));
    // float strength = strengthX * strengthY;
	// gl_FragColor =  vec4(strength, strength, strength, 1.0);


    // // Pattern 14
    // float strengthX = step(0.8, mod(vUv.x*10.0, 1.0)) * step(0.4, mod(vUv.y*10.0, 1.0));
    // float strengthY = step(0.8, mod(vUv.y*10.0, 1.0)) * step(0.4, mod(vUv.x*10.0, 1.0));
    // float strength = strengthX + strengthY;
	// gl_FragColor =  vec4(strength, strength, strength, 1.0);

    //  // Pattern 15
    // float strengthX = step(0.8, mod(vUv.x*10.0+0.2, 1.0)) * step(0.4, mod(vUv.y*10.0, 1.0));
    // float strengthY = step(0.8, mod(vUv.y*10.0+0.2, 1.0)) * step(0.4, mod(vUv.x*10.0, 1.0));
    // float strength = strengthX + strengthY;
	// gl_FragColor =  vec4(strength, strength, strength, 1.0);

    //  // Pattern 16
    // float strengthX = vUv.x;
    // float strength = abs(strengthX-0.5);
	// gl_FragColor =  vec4(strength, strength, strength, 1.0);

    //   // Pattern 17
    // float strengthX = abs(vUv.x-0.5);
    // float strengthY = abs(vUv.y-0.5);
    // float strength = min(strengthX, strengthY);
	// gl_FragColor =  vec4(strength, strength, strength, 1.0);

    // // Pattern 18
    // float strengthX = abs(vUv.x-0.5);
    // float strengthY = abs(vUv.y-0.5);
    // float strength = max(strengthX, strengthY);
	// gl_FragColor =  vec4(strength, strength, strength, 1.0);

    // // Pattern 19
    // float strengthX = abs(vUv.x-0.5);
    // float strengthY = abs(vUv.y-0.5);
    // float strength = step(0.2, max(strengthX, strengthY));
	// gl_FragColor =  vec4(strength, strength, strength, 1.0);

    //  // Pattern 20
    // float strengthX = abs(vUv.x-0.5);
    // float strengthY = abs(vUv.y-0.5);
    // float strength = step(0.2, max(strengthX, strengthY)) * (1.0 - step(0.25, max(strengthX, strengthY)));
	// gl_FragColor =  vec4(strength, strength, strength, 1.0);


    // // Pattern 21
    // float strength = floor(vUv.x*10.0)/10.0;
	// gl_FragColor =  vec4(strength, strength, strength, 1.0);

    // // Pattern 22
    // float strengthX = floor(vUv.x*10.0)/10.0;
    // float strengthY = floor(vUv.y*10.0)/10.0;
    // float strength = strengthX * strengthY;
	// gl_FragColor =  vec4(strength, strength, strength, 1.0);


    //  // Pattern 23
    // float strength = random(vUv);
	// gl_FragColor =  vec4(strength, strength, strength, 1.0);

     
     
    // Pattern 24
    // vec2 gridUv = vec2(floor(vUv.x * 10.0) / 10.0, floor(vUv.y * 10.0) / 10.0);
    // float strength = random(gridUv);
	// gl_FragColor =  vec4(strength, strength, strength, 1.0);

    // // Pattern 25
    // vec2 gridUv = vec2(floor(vUv.x * 10.0) / 10.0 , floor(vUv.x + vUv.y * 5.0) / 10.0) ;
    // float strength = random(gridUv);
	// gl_FragColor =  vec4(strength, strength, strength, 1.0);

    // // Pattern 26
    // float strength = length(vUv);
	// gl_FragColor =  vec4(strength, strength, strength, 1.0);

    // // Pattern 27
    // float strength = distance(vUv, vec2(0.5));
	// gl_FragColor =  vec4(strength, strength, strength, 1.0);

    // // Pattern 28
    // float strength = 1.0-distance(vUv, vec2(0.5));
	// gl_FragColor =  vec4(strength, strength, strength, 1.0);
    
    // // Pattern 29
    // float strength = 0.02 / distance(vUv, vec2(0.5));
	// gl_FragColor =  vec4(strength, strength, strength, 1.0);
    
    //  // Pattern 30
    // float strength = 0.15 / distance(vec2(vUv.x, ((vUv.y - 0.4) / 0.2)), vec2(0.5));
	// gl_FragColor =  vec4(strength, strength, strength, 1.0);

    // // Pattern 31
    //  float strength = 0.15 / (distance(vec2(vUv.x, (vUv.y - 0.5) * 5.0 + 0.5), vec2(0.5)));
    // strength *= 0.15 / (distance(vec2(vUv.y, (vUv.x - 0.5) * 5.0 + 0.5), vec2(0.5)));
	// gl_FragColor =  vec4(strength, strength, strength, 1.0);

    
}
