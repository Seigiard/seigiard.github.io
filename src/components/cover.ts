const vertex = `
attribute vec3 positionData;
attribute vec3 mappingData;
attribute vec4 frontLeft;
attribute vec4 sides;
uniform vec2 turn;
uniform float wink;
varying vec2 uv;
varying float shade;
varying float beard;
varying vec4 jawA;
varying vec4 jawB;
void main(){
    vec3 point=positionData/32.;
    vec3 mapping=mappingData/32.;
    vec3 p=point-vec3(386.,300.,18.);
    float yaw=turn.x*.105, pitch=turn.y*.057;
    uv=mapping.xy;
    if(mapping.z>0.5){
        vec2 corner=(point.xy-vec2(432.,362.))/vec2(29.,24.);
        p.xy+=vec2(.9,-3.3)*wink*exp(-dot(corner,corner));
        if(mapping.z>1.5) p.z=-18.;
        if(mapping.z==1.){
            float edge=smoothstep(106.,130.,abs(point.x-386.));
            float temple=smoothstep(185.,230.,point.y)*(1.-smoothstep(325.,370.,point.y));
            p.z=mix(p.z,max(0.,p.z)*.35-18.,edge*temple);
        }
        p.xz=mat2(cos(yaw),-sin(yaw),sin(yaw),cos(yaw))*p.xz;
        p.yz=mat2(cos(pitch),-sin(pitch),sin(pitch),cos(pitch))*p.yz;
        p.xy+=turn*vec2(9.,6.);
        shade=1.02-turn.x*.02;
    }else{
        p.x+=turn.x*6.*(1.-smoothstep(382.,510.,point.y));

        // The neck shares the face texture. Sample below the beard when the chin lifts.
        float neckX=point.x-391.;
        uv.y=max(uv.y,494.-.01*neckX*neckX);

        float chinDistance=length((point.xy-vec2(390.+turn.x*15.,325.+turn.y*8.))/vec2(138.,161.));
        float dx=neckX-turn.x*15.;
        float shadowY=483.-.0046*dx*dx-turn.x*dx*.04+turn.y*7.;
        float contact=exp(-abs(point.y-shadowY)/16.)*(1.-smoothstep(80.,128.,abs(dx)));
        float shadow=mix(.84,1.,smoothstep(.90,1.26,chinDistance))-.19*contact;

        // On the lit side the cast shadow extends past the jaw, leaving a second dark edge.
        float jawY=513.-length(vec2(dx,30.))-turn.x*dx*.18+turn.y*8.;
        float light=(1.-smoothstep(-40.,24.,dx))*smoothstep(-10.,21.,point.y-jawY);
        shade=shadow+light*max(.97-shadow,0.);
    }
    vec2 screen=p.xy*1.1+vec2(315.,288.);
    gl_Position=vec4(screen.x/320.-1.,1.-screen.y/290.,-p.z/500.,1.);
    jawA=frontLeft;
    jawB=sides;
    if(mapping.z>1.5 && point.x>500.) uv.x-=2.2;
    beard=mapping.z==1. ? smoothstep(270.,332.,point.y):0.;
}`;

const fragment = `
precision highp float;
varying vec2 uv;
varying float shade;
varying float beard;
varying vec4 jawA;
varying vec4 jawB;
uniform sampler2D face;
uniform sampler2D atlas;
uniform sampler2D eyelid;
uniform vec2 turn;
uniform vec2 gaze;
uniform float wink;
float bell(vec2 p){return exp(-dot(p,p));}
vec2 eye(vec2 p, float lid){
    p.y+=p.x*.08;
    float mask=(1.-smoothstep(8.,26.,abs(p.x)))*(1.-smoothstep(2.,9.,abs(p.y)));
    float lash=bell(p/vec2(29.,13.));
    float brow=bell((p+vec2(0.,29.))/vec2(35.,12.));
    float cheek=bell((p-vec2(12.,19.))/vec2(34.,16.));
    return vec2(7.4,2.8)*gaze*mask*(1.-lid)
        +vec2(0.,lid*(lash*(8.-p.y*1.35)-brow*4.-cheek*2.5)-brow*gaze.y*1.6);
}
void main(){
    vec2 p=uv;
    p-=eye(uv-vec2(319.,250.),0.)+eye(uv-vec2(439.,240.),wink);
    float gray=dot(texture2D(face,p/750.).rgb,vec3(.30,.59,.11));
    vec2 local=uv-vec2(440.,243.);
    if(wink>0. && abs(local.x)<52. && abs(local.y)<23.){
        vec2 samplePoint=vec2(93.,61.)+mat2(1.54,.20,-.20,1.54)*local;
        float closed=dot(texture2D(eyelid,samplePoint/vec2(192.,128.)).rgb,vec3(.30,.59,.11));
        float region=1.-smoothstep(.62,1.,length((local-vec2(4.,0.))/vec2(48.,22.)));
        float light=mix(.79,.71,smoothstep(-28.,25.,local.x));
        gray=mix(gray,closed*light,region*smoothstep(.35,.91,wink));
    }
    if(beard>0.){
        vec3 lum=vec3(.30,.59,.11);
        float chin=dot(texture2D(atlas,jawA.xy).rgb,lum);
        float cheek=dot(texture2D(atlas,jawA.zw).rgb,lum);
        float jaw=dot(texture2D(atlas,jawB.xy).rgb,lum);
        float side=dot(texture2D(atlas,jawB.zw).rgb,lum);
        float left=1.-smoothstep(292.,342.,p.x);
        float right=smoothstep(440.,492.,p.x);
        float bottom=smoothstep(399.,438.,p.y);
        float lower=smoothstep(336.,405.,p.y);
        float lit=gray+.065*(1.-smoothstep(.20,.60,gray));
        float strands=mix(cheek,jaw,.38+.24*lower);
        lit=mix(lit,strands,left*(.38+.12*turn.x)*(.55+.45*lower));
        lit=mix(lit,side*.95+.045,right*(.38-.12*turn.x)*(1.-smoothstep(369.,427.,p.y)));
        lit=mix(lit,chin*1.04+.014,bottom*(.60-.14*turn.y));
        gray=mix(gray,lit,beard);
    }
    vec2 grid=mat2(.866,-.5,.5,.866)*gl_FragCoord.xy/8.;
    float dotMask=1.-smoothstep(.19,.36,length(fract(grid)-.5));
    float ink=((gray-.5)*1.24+.56)*shade*(1.-dotMask*.23);
    gl_FragColor=vec4(vec3(ink),1.);
}`;

async function loadTextures(portrait: HTMLElement) {
    const mobile = portrait.querySelector<HTMLElement>("[data-mobile-face]");
    const isMobile = matchMedia("(max-width: 48rem)").matches;

    const face =
        isMobile && mobile?.dataset.mobileFace ? mobile.dataset.mobileFace : "/mesh/portrait.webp";

    const jaw = isMobile && mobile?.dataset.mobileJaw ? mobile.dataset.mobileJaw : "/mesh/jaw.webp";

    return Promise.all(
        [
            ["face", face],
            ["atlas", jaw],
            ["eyelid", "/mesh/lid.jpg"],
        ].map(async ([name, file]) => {
            const image = new Image();
            image.src = file;
            await image.decode();

            return { name, image };
        }),
    );
}

function isNearViewport(portrait: HTMLElement): boolean {
    const box = portrait.getBoundingClientRect();

    return box.bottom >= -160 && box.top <= window.innerHeight + 160;
}

function waitUntilVisible(portrait: HTMLElement): Promise<void> {
    if (!("IntersectionObserver" in window)) {
        if (isNearViewport(portrait)) return Promise.resolve();

        return new Promise((resolve) => {
            const checkVisibility = () => {
                if (!isNearViewport(portrait)) return;
                window.removeEventListener("scroll", checkVisibility);
                window.removeEventListener("resize", checkVisibility);
                resolve();
            };

            window.addEventListener("scroll", checkVisibility, { passive: true });
            window.addEventListener("resize", checkVisibility, { passive: true });
        });
    }

    return new Promise((resolve) => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry?.isIntersecting) return;
                observer.disconnect();
                resolve();
            },
            { rootMargin: "160px" },
        );

        observer.observe(portrait);
    });
}

async function waitForMotion(motion: MediaQueryList): Promise<void> {
    while (motion.matches) {
        await new Promise<void>((resolve) => {
            motion.addEventListener("change", () => resolve(), { once: true });
        });
    }
}

async function waitForCriticalImage(portrait: HTMLElement): Promise<void> {
    const isNarrow = matchMedia("(max-width: 48rem)").matches;

    const image = isNarrow
        ? document.querySelector<HTMLImageElement>(".sample .catalogue img[fetchpriority='high']")
        : portrait.querySelector<HTMLImageElement>(".head");

    if (image) await image.decode().catch(() => undefined);
}

async function waitUntilReady(portrait: HTMLElement, motion: MediaQueryList): Promise<void> {
    while (true) {
        await waitForMotion(motion);

        if (!isNearViewport(portrait)) await waitUntilVisible(portrait);

        await waitForCriticalImage(portrait);

        if (!motion.matches && isNearViewport(portrait)) return;
    }
}

async function loadMesh() {
    const response = await fetch("/mesh/head.bin");

    if (!response.ok || !response.body) throw new Error("Missing portrait mesh");

    const stream = response.body.pipeThrough(new DecompressionStream("gzip"));
    const data = await new Response(stream).arrayBuffer();
    const count = new DataView(data).getUint32(0, true);
    const vertices = new Int16Array(data, 4, count * 6);
    const projections = new Uint16Array(data, 4 + vertices.byteLength, count * 8);
    const indices = new Uint16Array(data, 4 + vertices.byteLength + projections.byteLength);

    for (const [values, stride] of [
        [vertices, 6],
        [projections, 8],
        [indices, 1],
    ] as const) {
        for (let i = stride; i < values.length; i++) values[i] += values[i - stride];
    }

    return { vertices, projections, indices };
}

export async function animatePortrait(portrait: HTMLElement): Promise<void> {
    const canvas = portrait.querySelector("canvas");
    const head = portrait.querySelector<HTMLElement>(".head");
    const cutout = portrait.querySelector(".cutout");
    const rings = portrait.querySelectorAll(".ring");
    const dot = portrait.querySelector(".satellite");
    const disc = portrait.querySelector(".disc");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");

    if (!canvas || !head || !cutout || !dot || !disc) return;

    await waitUntilReady(portrait, motion);

    const gl = canvas.getContext("webgl", { preserveDrawingBuffer: true });
    const program = gl?.createProgram();

    if (!gl || !program || !("DecompressionStream" in window)) return;

    for (const [kind, source] of [
        [gl.VERTEX_SHADER, vertex],
        [gl.FRAGMENT_SHADER, fragment],
    ] as const) {
        const shader = gl.createShader(kind);

        if (!shader) return;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        gl.attachShader(program, shader);
    }

    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const [{ vertices, indices, projections }, textures] = await Promise.all([
        loadMesh(),
        loadTextures(portrait),
    ]);

    await waitUntilReady(portrait, motion);

    gl.enable(gl.DEPTH_TEST);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);

    for (const [name, offset] of [
        ["positionData", 0],
        ["mappingData", 6],
    ] as const) {
        const location = gl.getAttribLocation(program, name);
        gl.enableVertexAttribArray(location);
        gl.vertexAttribPointer(location, 3, gl.SHORT, false, 12, offset);
    }

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, projections, gl.STATIC_DRAW);

    for (const [name, offset] of [
        ["frontLeft", 0],
        ["sides", 8],
    ] as const) {
        const location = gl.getAttribLocation(program, name);
        gl.enableVertexAttribArray(location);
        gl.vertexAttribPointer(location, 4, gl.UNSIGNED_SHORT, true, 16, offset);
    }

    const outline = cutout.getAttribute("points") ?? "";
    const corners = outline.split(" ").map((pair) => pair.split(",").map(Number));
    const turn = gl.getUniformLocation(program, "turn");
    const gaze = gl.getUniformLocation(program, "gaze");
    const wink = gl.getUniformLocation(program, "wink");

    for (const [unit, { name, image }] of textures.entries()) {
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.uniform1i(gl.getUniformLocation(program, name), unit);
        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    }

    let releaseTimer = 0;

    let gx = 0,
        gy = 0,
        x = 0,
        y = 0,
        tx = 0,
        ty = 0,
        frame = 0,
        last = 0,
        click = -1000;

    const showStill = () => {
        head.hidden = false;
        canvas.hidden = true;
        cutout.setAttribute("points", outline);

        for (const ring of rings) ring.setAttribute("transform", "rotate(-22 338 305)");
        dot.setAttribute("cx", "19.3");
        dot.setAttribute("cy", "346.4");
        disc.removeAttribute("transform");
    };

    canvas.addEventListener("webglcontextlost", showStill);

    const draw = (now: number) => {
        if (motion.matches || gl.isContextLost()) return;

        canvas.hidden = false;
        head.hidden = true;
        const k = 1 - Math.exp(-Math.min(40, now - last) / (tx === 0 && ty === 0 ? 295 : 175));
        last = now;
        gx += (tx - gx) * (1 - (1 - k) ** 2);
        gy += (ty - gy) * (1 - (1 - k) ** 2);
        x += (tx - x) * k;
        y += (ty - y) * k;
        const elapsed = now - click;
        const lid = elapsed < 340 ? Math.sin((Math.PI * elapsed) / 340) ** 2 : 0;
        const tilt = -22 + x * 2.4 - y * 1.6 + lid * 1.2;

        for (const ring of rings) ring.setAttribute("transform", `rotate(${tilt} 338 305)`);

        const angle = 2.686 - x * 0.19 + y * 0.08 - lid * 0.08;
        dot.setAttribute("cx", String(338 + 355 * Math.cos(angle)));
        dot.setAttribute("cy", String(305 + 94 * Math.sin(angle)));
        disc.setAttribute("transform", `translate(${-16 * x} ${-12 * y})`);

        const points = corners.map(([u, v]) => {
            const weight = Math.max(0, Math.min(1, (475 - v) / 110));
            const depth = -18 - (u - 315) * x * 0.105;

            return [
                u + weight * x * (8 - (u - 315) * x * 0.0055),
                v + weight * y * (6.6 + depth * 0.057),
            ].join(",");
        });

        cutout.setAttribute("points", points.join(" "));
        gl.uniform2f(turn, x, y);
        gl.uniform2f(gaze, gx, gy);
        gl.uniform1f(wink, lid);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.drawElements(gl.TRIANGLES, indices.byteLength / 2, gl.UNSIGNED_SHORT, 0);
        frame =
            Math.abs(tx - x) + Math.abs(ty - y) > 0.002 || elapsed < 350
                ? requestAnimationFrame(draw)
                : 0;
    };

    const wake = (allowOutsideViewport = false) => {
        if (!motion.matches && (allowOutsideViewport || isNearViewport(portrait)) && !frame) {
            frame = requestAnimationFrame(draw);
        }
    };

    const triggerWink = () => {
        if (motion.matches) return;
        click = performance.now();
        wake();
    };

    portrait.dataset.ready = "true";
    portrait.addEventListener("click", triggerWink);

    if (portrait.dataset.queuedWink === "true") triggerWink();
    delete portrait.dataset.queuedWink;

    const reset = () => {
        window.clearTimeout(releaseTimer);
        tx = 0;
        ty = 0;
        wake();
    };

    const follow = (event: PointerEvent) => {
        if (motion.matches) return;
        const box = portrait.getBoundingClientRect();

        if (box.bottom < 0 || box.top > innerHeight) return;
        tx = Math.tanh((event.clientX - box.left - box.width * 0.47) / (box.width * 0.42));
        ty = Math.tanh((event.clientY - box.top - box.height * 0.4) / (box.height * 0.52));
        window.clearTimeout(releaseTimer);
        releaseTimer = window.setTimeout(reset, 1100);
        wake();
    };

    window.addEventListener("pointermove", follow);
    portrait.addEventListener("pointerdown", follow);
    portrait.addEventListener("pointercancel", reset);
    document.documentElement.addEventListener("pointerleave", (event) => {
        if (event.pointerType !== "touch") reset();
    });
    motion.addEventListener("change", (event) => {
        window.clearTimeout(releaseTimer);
        cancelAnimationFrame(frame);
        frame = 0;
        gx = gy = x = y = tx = ty = 0;
        click = -1000;

        if (event.matches) {
            showStill();

            return;
        }

        wake(true);
    });
    wake();
}
