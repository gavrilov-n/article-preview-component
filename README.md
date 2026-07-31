# Frontend Mentor - Article preview component solution

This is a solution to the [Article preview component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/article-preview-component-dYBN_pYFT). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the component depending on their device's screen size
- See the social media share links when they click the share icon

### Screenshot

![1785494941933](image/README-template/1785494941933.png)

*Mobile Screen default*

![1785494967591](image/README-template/1785494967591.png)

*Mobile Screen with active button*

![1785495089348](image/README-template/1785495089348.png)

*Mobile and Tablet default*

![1785495060179](image/README-template/1785495060179.png)

*Mobile and Tablet with active button*

### Links

- Live Site URL: [Link to website]([https://your-live-site-url.com](https://beamish-creponne-950346.netlify.app/))

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Sass
- Mobile-first workflow
- JS

### What I learned

This is the first project where I implemented JavaScript. The JS code is pretty simple. I just the button waits for click event and when user click on it, the buttons toggle off/on `.action` class. Action class replace display property of `.info`and`.social` classes.

To see how you can add code snippets, see below:

```js
const buttonShare = document.getElementById('share');

const shareArea = document.querySelector('.info');

buttonShare.addEventListener('click', () => shareArea.classList.toggle('active'));
```

### Continued development

I'm still strugling when it comes to outline of margin and padding. Also with functions such as calc() and clamp().
