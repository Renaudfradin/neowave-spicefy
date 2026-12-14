// NAME: NeoWave Tint
// AUTHOR: Renaud
// DESCRIPTION: Teinte l'horizon avec la pochette, sans changer la palette.

(function NeoWaveTint() {
  if (!Spicetify?.Player) {
    setTimeout(NeoWaveTint, 100);
    return;
  }

  let request = 0;

  function coverUrl(track) {
    const meta = track?.metadata || {};
    const direct = meta.image_xlarge_url || meta.image_large_url || meta.image_url || "";
    if (direct.startsWith("http")) return direct;
    const albumImage = track?.album?.images?.find((image) => image?.url?.startsWith("http"));
    if (albumImage) return albumImage.url;
    const trackImage = track?.images?.find((image) => image?.url?.startsWith("http"));
    return trackImage?.url || "";
  }

  function clearTint() {
    document.documentElement.style.removeProperty("--neowave-horizon-a");
    document.documentElement.style.removeProperty("--neowave-horizon-b");
  }

  function pickColors(pixels) {
    const buckets = Array.from({ length: 12 }, () => ({ n: 0, r: 0, g: 0, b: 0 }));
    for (let index = 0; index < pixels.length; index += 4) {
      const red = pixels[index];
      const green = pixels[index + 1];
      const blue = pixels[index + 2];
      const alpha = pixels[index + 3];
      if (alpha < 200) continue;
      const max = Math.max(red, green, blue);
      const min = Math.min(red, green, blue);
      const delta = max - min;
      const lightness = (max + min) / 510;
      if (delta < 28 || lightness < 0.12 || lightness > 0.9) continue;
      let hue = 0;
      if (max === red) hue = ((green - blue) / delta) % 6;
      else if (max === green) hue = (blue - red) / delta + 2;
      else hue = (red - green) / delta + 4;
      hue = (hue * 60 + 360) % 360;
      const slot = Math.floor(hue / 30) % 12;
      buckets[slot].n += 1;
      buckets[slot].r += red;
      buckets[slot].g += green;
      buckets[slot].b += blue;
    }

    const ranked = buckets.filter((bucket) => bucket.n > 0).sort((left, right) => right.n - left.n);
    if (!ranked.length) return null;

    const hex = (bucket) => {
      const channels = [bucket.r, bucket.g, bucket.b].map((channel) =>
        Math.round(channel / bucket.n)
          .toString(16)
          .padStart(2, "0")
      );
      return `#${channels.join("")}`;
    };

    return {
      a: hex(ranked[0]),
      b: hex(ranked[1] || ranked[0]),
    };
  }

  function applyCover(track) {
    const url = coverUrl(track);
    const token = ++request;
    if (!url) {
      clearTint();
      return;
    }

    const image = new Image();
    image.crossOrigin = "anonymous";
    image.onload = () => {
      if (token !== request) return;
      try {
        const canvas = document.createElement("canvas");
        canvas.width = 24;
        canvas.height = 24;
        const context = canvas.getContext("2d", { willReadFrequently: true });
        context.drawImage(image, 0, 0, 24, 24);
        const colors = pickColors(context.getImageData(0, 0, 24, 24).data);
        if (!colors) return;
        document.documentElement.style.setProperty("--neowave-horizon-a", colors.a);
        document.documentElement.style.setProperty("--neowave-horizon-b", colors.b);
      } catch (error) {
        /* La pochette n'est pas lisible. L'horizon garde la palette. */
      }
    };
    image.onerror = () => {
      if (token === request) clearTint();
    };
    image.src = url;
  }

  applyCover(Spicetify.Player.data?.item);
  Spicetify.Player.addEventListener("songchange", (event) => {
    applyCover(event?.data?.item || Spicetify.Player.data?.item);
  });
})();
