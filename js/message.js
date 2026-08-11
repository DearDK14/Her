// MESSAGE PAGE JAVASCRIPT

const text = `# Happy Birthday, Diya! ❤️

Hey Diya,

Happy Birthday! 🎂❤️

I just wanted to make something small for you and give you a little reason to smile today.

I’m really happy that you are a part of my life. We’ve shared many good moments, silly talks, and memories that I’ll always remember.

On your special day, I just want to wish you lots of happiness, good health, and success. Keep smiling, keep being the wonderful person you are, and never stop chasing the things that make you happy.

I hope this new year of your life brings you many beautiful memories and good times.

Thank you for being such a good friend. I’m really lucky to have a friend like you. ❤️

Once again, **Happy Birthday, Diya!** 🎉💐

Stay happy, stay smiling, and enjoy your day! ✨

**Made with ❤️ just for you.**
`;


const typewriter = document.getElementById("typewriter");
let index = 0;

// TYPEWRITER EFFECT

function typeText() {
    if (index < text.length) {
        typewriter.textContent += text.charAt(index);
        index++;
        setTimeout(typeText, 35);
    }
}

// START TYPING

typeText();