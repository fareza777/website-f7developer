(() => {
  'use strict';

  const canvas = document.getElementById('game');
  const bootBar = document.getElementById('bootBar');
  const bootStatus = document.getElementById('bootStatus');
  const expectedBytes = 34708955;
  let ready = false;
  let instance = null;

  function status(text, percent) {
    bootStatus.textContent = text;
    if (Number.isFinite(percent)) {
      bootBar.style.width = `${Math.max(0, Math.min(100, percent))}%`;
    }
  }

  function fail(message, error) {
    if (error) console.error(error);
    document.body.classList.add('error');
    status(message, 100);
  }

  function focusCanvas() {
    try {
      canvas.focus({ preventScroll: true });
    } catch (_) {
      canvas.focus();
    }
  }

  if (!window.rive) {
    fail('The Rive runtime did not load.');
    return;
  }

  const probe = document.createElement('canvas');
  const gl = probe.getContext('webgl2');
  if (!gl) {
    fail('This game needs a browser with WebGL 2 enabled.');
    return;
  }

  window.rive.RuntimeLoader.setWasmUrl('./rive.wasm');
  window.rive.RuntimeLoader.setWasmFallbackUrl('./rive_fallback.wasm');

  canvas.addEventListener('contextmenu', (event) => event.preventDefault());
  canvas.addEventListener('pointerdown', focusCanvas);
  window.addEventListener('keydown', focusCanvas);

  function markReady() {
    if (ready) return;
    ready = true;
    status('Ready.', 100);
    document.body.classList.add('ready');
    focusCanvas();
  }

  function start(buffer) {
    status('Preparing the valley…', 98);
    try {
      instance = new window.rive.Rive({
        canvas,
        buffer,
        artboard: 'Cinderline',
        stateMachine: 'Response',
        autoplay: true,
        autoBind: true,
        layout: new window.rive.Layout({
          fit: window.rive.Fit.Contain,
          alignment: window.rive.Alignment.Center,
        }),
        enableGPUCanvas: true,
        useReplayWorker: false,
        useOffscreenRenderer: false,
        enableRiveAssetCDN: false,
        tabIndex: 0,
        focusOptions: { allowFocusInterrupt: true },
        onLoad: () => status('Opening the incident line…', 99),
        onAdvance: markReady,
        onLoadError: (event) => fail('The game file could not be started.', event),
      });
      const resize = () => {
        if (instance && !instance.destroyed) instance.resizeDrawingSurfaceToCanvas();
      };
      resize();
      requestAnimationFrame(resize);
      window.addEventListener('resize', resize);
      window.addEventListener('orientationchange', resize);
    } catch (error) {
      fail('The game could not be started.', error);
    }
  }

  async function load() {
    try {
      status('Loading the valley…', 2);
      const bytes = new Uint8Array(expectedBytes);
      let received = 0;
      function append(chunk) {
        bytes.set(chunk, received);
        received += chunk.byteLength;
        status('Loading the valley… ' + (received / 1048576).toFixed(1) + ' MiB', 4 + (received / expectedBytes) * 90);
      }
      for (const part of ['valley-1.bin', 'valley-2.bin']) {
        const response = await fetch('./' + part);
        if (!response.ok) throw new Error(part + ' returned HTTP ' + response.status);
        if (!response.body?.getReader) {
          append(new Uint8Array(await response.arrayBuffer()));
          continue;
        }
        const reader = response.body.getReader();
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          append(value);
        }
      }
      if (received !== expectedBytes) throw new Error('Incomplete game data');
      start(bytes.buffer);
    } catch (error) {
      fail('The game files could not be loaded.', error);
    }
  }

  load();
})();
