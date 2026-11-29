# Paper thumbnails (optional)

Put a figure for a paper in this folder (e.g. `lcr_cvpr2023.png`, about 600 px wide).
Then, in `index.html`, change that paper's `<li class="pub">` into the image layout:

```html
<li class="pub paper-box">
  <div class="paper-box__image">
    <span class="badge"><span class="badge__label">CVPR</span><span class="badge__value">2023</span></span>
    <img src="assets/img/pubs/lcr_cvpr2023.png" alt="LCR overview">
  </div>
  <div class="paper-box__text">
    <a class="pub__title" href="...">Paper title</a>
    <span class="pub__authors"><span class="me">Yangyang Shu</span>, ...</span>
    <span class="pub__venue"><em>Venue, year.</em> <span class="pub__links"><a href="...">[code]</a></span></span>
  </div>
</li>
```

Papers without an image keep the plain list style with the badge in front of the title.
