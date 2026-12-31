const vertex = `
attribute vec2 point;
varying vec2 uv;
void main(){
    gl_Position=vec4(point,0.,1.);
    uv=vec2(point.x,-point.y)*.5+.5;
}`;

const fragment = `
precision highp float;
varying vec2 uv;
uniform sampler2D face;
uniform vec2 gaze;
uniform float wink;
float bell(vec2 p){return exp(-dot(p,p));}
vec2 eye(vec2 p, float lid){
    p.y+=p.x*.065;
    float mask=bell(p/vec2(23.,6.5));
    float lash=bell(p/vec2(29.,13.));
    float brow=bell((p+vec2(0.,35.))/vec2(40.,12.));
    return vec2(6.,2.8)*gaze*mask*(1.-lid)
        +vec2(0.,lid*(lash*(8.-p.y*1.35)-brow*4.)-brow*gaze.y*2.);
}
void main(){
    vec2 p=uv*600.;
    float depth=bell((p-vec2(290.,255.))/vec2(139.,180.));
    float nose=bell((p-vec2(288.,298.))/vec2(40.,59.));
    p-=gaze*(depth*10.+nose*5.);
    p-=eye(p-vec2(222.,239.),wink)+eye(p-vec2(351.,229.),0.);
    gl_FragColor=texture2D(face,p/600.);
}`;

export function animatePortrait(portrait: HTMLElement): void {
    const canvas = portrait.querySelector("canvas");
    const head = portrait.querySelector<HTMLElement>(".head");
    const cutout = portrait.querySelector(".cutout");
    const dot = portrait.querySelector(".satellite");
    const disc = portrait.querySelector(".disc");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");

    if (!canvas || !head || !cutout || !dot || !disc) return;

    if (motion.matches) {
        motion.addEventListener("change", () => animatePortrait(portrait), { once: true });

        return;
    }

    const gl = canvas.getContext("webgl", { preserveDrawingBuffer: true });
    const program = gl?.createProgram();

    if (!gl || !program) return;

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
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const point = gl.getAttribLocation(program, "point");
    gl.enableVertexAttribArray(point);
    gl.vertexAttribPointer(point, 2, gl.FLOAT, false, 0, 0);
    const gaze = gl.getUniformLocation(program, "gaze");
    const wink = gl.getUniformLocation(program, "wink");
    const image = new Image();

    image.onload = () => {
        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);

        let x = 0,
            y = 0,
            tx = 0,
            ty = 0,
            frame = 0,
            last = 0,
            click = -1000;

        const draw = (now: number) => {
            const k = 1 - Math.exp(-Math.min(32, now - last) / 88);
            last = now;
            x += (tx - x) * k;
            y += (ty - y) * k;
            const elapsed = now - click;
            const lid = elapsed < 340 ? Math.sin((Math.PI * elapsed) / 340) ** 2 : 0;
            const angle = 2.504 - x * 0.96 + y * 0.32 - lid * 0.3;
            dot.setAttribute("cx", String(320 + 331 * Math.cos(angle)));
            dot.setAttribute("cy", String(325 + 89 * Math.sin(angle)));
            disc.setAttribute("transform", `translate(${-16 * x} ${-12 * y})`);
            head.style.transform = `translate(${(20 + x * 7) / 6}%, ${(-20 + y * 4) / 6}%)`;
            cutout.setAttribute("transform", `translate(${23 + x} -22)`);
            gl.uniform2f(gaze, x, y);
            gl.uniform1f(wink, lid);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
            frame =
                Math.abs(tx - x) + Math.abs(ty - y) > 0.002 || elapsed < 350
                    ? requestAnimationFrame(draw)
                    : 0;
        };

        const wake = () => {
            if (!frame) frame = requestAnimationFrame(draw);
        };

        const reset = () => {
            tx = 0;
            ty = 0;
            wake();
        };

        window.addEventListener("pointermove", (event) => {
            if (motion.matches) return;
            const box = portrait.getBoundingClientRect();

            if (box.bottom < 0 || box.top > innerHeight) return;
            tx = Math.tanh((event.clientX - box.left - box.width * 0.47) / (box.width * 0.42));
            ty = Math.tanh((event.clientY - box.top - box.height * 0.37) / (box.height * 0.52));
            wake();
        });
        document.documentElement.addEventListener("pointerleave", reset);
        portrait.addEventListener("click", () => {
            if (motion.matches) return;
            click = performance.now();
            reset();
        });
        motion.addEventListener("change", () => {
            cancelAnimationFrame(frame);
            frame = 0;
            x = y = tx = ty = 0;
            click = -1000;
            draw(performance.now());
        });
        wake();
    };

    image.src = "/img/avatar.jpg";
}
