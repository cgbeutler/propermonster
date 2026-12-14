<script lang="ts">
    import { onMount } from "svelte";

    let {
        faces = 6,
        showPips = false,
        result = $bindable(Infinity),
        active = $bindable(false),
        enabled = true,
        invert = false,
        height = "48px",
    } : {
        faces?: number;
        showPips?: boolean;
        result?: number;
        active?: boolean;
        enabled?: boolean;
        invert?: boolean;
        height?: string;
    } = $props();

    const fateFlag :number = -1;
    const eyeFlag :number = -2;
    const powFlag :number = -3;
    const powFaces :Array<number> = [0,1,1,2,2,2,3,3,3,3,4,4,4,4,4,5,5,5,5,5,6,6,6,6,7,7,7,8,8,9];
    const attackFlag :number = -4;
    const attackFaces :Array<number> = [0,1,1,2];

    let die = $state<HTMLButtonElement>();
    let overlayAnim = $state<HTMLDivElement>();

    function _roll() {
        if (faces > 0) return Math.floor( Math.random() * faces ) + 1;
        if (faces == fateFlag) return Math.floor( Math.random() * 3 ) - 1;
        if (faces == eyeFlag) {
            var sixes = Math.floor( Math.random() * 6 ) + 1;
            if (sixes == 1) return 1
            if (sixes == 2 || sixes == 3) return 2
            if (sixes == 4 || sixes == 5 || sixes == 6) return 3
        }
        if (faces == powFlag) return powFaces[Math.floor( Math.random() * powFaces.length )];
        if (faces == attackFlag) return attackFaces[Math.floor( Math.random() * attackFaces.length )];
        return 0;
    }
    
    let hideDie :boolean = $state(false);
    let timeout :ReturnType<typeof setTimeout> | undefined;
    function _restartRollAnimation() {
        if (!die || !overlayAnim) return;
        const dieEl = die;
        const overlayEl = overlayAnim;
        // Clear the animation
        overlayEl.style.animation = 'none';
        overlayEl.offsetHeight; //needed hack

        // Start anims
        let delay = Math.random() * 0.1;
        overlayEl.style.animation = '';
        overlayEl.style.animationDuration = '1s';
        overlayEl.style.animationDelay = "-" + delay + "s";
        overlayEl.offsetHeight; //needed hack
        
        if (timeout) { clearTimeout(timeout); timeout = undefined; }
        hideDie = true;
        timeout = setTimeout(()=> {
            dieEl.style.animation = 'none';
            dieEl.offsetHeight; //needed hack
            dieEl.style.animation = '';
            dieEl.offsetHeight; //needed hack
            hideDie = false;
        }, (0.42 - delay)*1000)
    }

    export function roll() {
        if (!enabled) return;
        result = _roll();
        active = false;
        _restartRollAnimation();
    }
    export function rollIfActive() {
        if (!active || !enabled) return;
        result = _roll();
        active = false;
        _restartRollAnimation();
    }

    onMount(() => {
        if (enabled && result === Infinity) {
            // An unset result means this die was just added: roll it once.
            roll();
        }
        else if (!enabled)
        {
            // Hack to clear the animation
            die!.style.animation = 'none';
            overlayAnim!.style.animation = 'none';
            die!.offsetHeight;
            overlayAnim!.offsetHeight;
        }
    })
</script>

<div>
    <!--was class:inverted={invert} -->
    <button bind:this={die} type="button" class:active={active} class:show-pips={showPips}
        style="--height: {height}; {hideDie ? "background-size: 0;" : ""}"
        onclick={() => {active = enabled && !active}} disabled={!enabled}
        class="die
            faces-{
                faces == fateFlag ? "F" :
                faces == eyeFlag ? "E" :
                faces == powFlag ? "Pow" :
                faces == attackFlag ? "Attack" :
                faces
            }{faces == 6 && invert ? "-inverted" : "" }
            result-{result}
        "
        >
        {hideDie ? "" : result == Infinity ? "?" : result}
        <div bind:this={overlayAnim} class="overlay-anim"></div>
    </button>
</div>

<style>

.die {
    display: inline-flex;
    position: relative;
    background-image: url('/img/dice/d6.svg');
    background-color: transparent;
    background-repeat: no-repeat;
    background-position: center;
    background-size: cover;
    color: black;
    width: var(--height);
    height: var(--height);
    margin: 0px;
    border: 0px;
    padding: 0px;
    align-items: center;
    justify-content: center;
    font-size: calc(0.375 * var(--height));
    font-weight: bold;
    text-align: center;
    animation-name: shake;
    animation-duration: 0.2s;
    animation-iteration-count: 1;
    transform-origin: 50% 50%;
}
.die.active {
    animation-name: shake;
    animation-duration: 0.4s;
    transform-origin: 50% 50%;
    animation-iteration-count: infinite;
}
.die:disabled,
.die[disabled] {
    pointer-events: none;
}

.die.faces-2 { background-image: url('/img/dice/d2.svg'); }
.die.faces-4 { background-image: url('/img/dice/d4.svg'); }
.die.faces-6 { background-image: url('/img/dice/d6.svg'); }
.die.faces-6-inverted { background-image: url('/img/dice/d6-inverted.svg'); }
.die.faces-8 { background-image: url('/img/dice/d8.svg'); }
.die.faces-10 { background-image: url('/img/dice/d10.svg'); }
.die.faces-12 { background-image: url('/img/dice/d12.svg'); }
.die.faces-20 { background-image: url('/img/dice/d20.svg'); }
.die.faces-30 { background-image: url('/img/dice/d30.svg'); }
.die.faces-100 { background-image: url('/img/dice/d100.svg'); }
.die.faces-F { background-image: url('/img/dice/dF.svg'); font-size: 0px; }
.die.faces-Pow { background-image: url('/img/dice/dPow.svg'); }
.die.faces-Attack { background-image: url('/img/dice/d4.svg'); }

.die.show-pips.faces-6.result-0 { background-image: url('/img/dice/d6.svg'); font-size: 0px; }
.die.show-pips.faces-6.result-1 { background-image: url('/img/dice/d6-1.svg'); font-size: 0px; }
.die.show-pips.faces-6.result-2 { background-image: url('/img/dice/d6-2.svg'); font-size: 0px; }
.die.show-pips.faces-6.result-3 { background-image: url('/img/dice/d6-3.svg'); font-size: 0px; }
.die.show-pips.faces-6.result-4 { background-image: url('/img/dice/d6-4.svg'); font-size: 0px; }
.die.show-pips.faces-6.result-5 { background-image: url('/img/dice/d6-5.svg'); font-size: 0px; }
.die.show-pips.faces-6.result-6 { background-image: url('/img/dice/d6-6.svg'); font-size: 0px; }

.die.show-pips.faces-6-inverted.result-0 { background-image: url('/img/dice/d6-inverted.svg'); font-size: 0px; }
.die.show-pips.faces-6-inverted.result-1 { background-image: url('/img/dice/d6-1-inverted.svg'); font-size: 0px; }
.die.show-pips.faces-6-inverted.result-2 { background-image: url('/img/dice/d6-2-inverted.svg'); font-size: 0px; }
.die.show-pips.faces-6-inverted.result-3 { background-image: url('/img/dice/d6-3-inverted.svg'); font-size: 0px; }
.die.show-pips.faces-6-inverted.result-4 { background-image: url('/img/dice/d6-4-inverted.svg'); font-size: 0px; }
.die.show-pips.faces-6-inverted.result-5 { background-image: url('/img/dice/d6-5-inverted.svg'); font-size: 0px; }
.die.show-pips.faces-6-inverted.result-6 { background-image: url('/img/dice/d6-6-inverted.svg'); font-size: 0px; }

.die.faces-F.result--1 { background-image: url('/img/dice/dF-minus.svg'); font-size: 0px; }
.die.faces-F.result-1 { background-image: url('/img/dice/dF-plus.svg'); font-size: 0px; }

.die.faces-E.result-1 { background-image: url('/img/dice/d6-snake.svg'); font-size: 0px; }
.die.faces-E.result-2 { background-image: url('/img/dice/d6-bat.svg'); font-size: 0px; }
.die.faces-E.result-3 { background-image: url('/img/dice/d6-fish.svg'); font-size: 0px; }

/* .die.inverted { filter: invert(100%); -webkit-filter: invert(100%); } */

.overlay-anim {
    position: absolute;
    padding: 0;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: none;
    background-color: transparent;
    background-repeat: no-repeat;
    background-position: center;
    background-size: cover;
    animation-name: roll;
    animation-duration: 0s;
    animation-iteration-count: 1;
}
.die:disabled .overlay-anim,
.die[disabled] .overlay-anim {
    pointer-events: none;
}

@keyframes shake {
    0% { -webkit-transform: translate(1px, 1px) rotate(0deg); } 
    10% { -webkit-transform: translate(-1px, -1px) rotate(-1deg); }
    20% { -webkit-transform: translate(-1px, 0px) rotate(1deg); }
    30% { -webkit-transform: translate(0px, 1px) rotate(0deg); }
    40% { -webkit-transform: translate(1px, -1px) rotate(1deg); }
    50% { -webkit-transform: translate(-1px, 1px) rotate(-1deg); }
    60% { -webkit-transform: translate(-1px, 1px) rotate(0deg); }
    70% { -webkit-transform: translate(1px, 1px) rotate(-1deg); }
    80% { -webkit-transform: translate(-1px, -1px) rotate(1deg); }
    90% { -webkit-transform: translate(1px, 1px) rotate(0deg); }
    100% { -webkit-transform: translate(1px, -1px) rotate(-1deg); }
}

@keyframes momentary-hide {
    0% { background-size: 1%; font-size: 0; }
    99% { background-size: 1%; font-size: 0; }
    100% { background-size: 100%; font-size: calc(0.375 * var(--height)); }
}

@keyframes roll {
    0% { background-image: url('/img/dice/roll-0.svg'); }
    8% { background-image: url('/img/dice/roll-2.svg'); }
    16% { background-image: url('/img/dice/roll-1.svg'); }
    24% { background-image: url('/img/dice/roll-3.svg'); }
    32% { background-image: url('/img/dice/roll-5.svg'); }
    40% { background-image: url('/img/dice/roll-4.svg'); background-size: 100%; }
    48% { background-image: url('/img/dice/roll-shine.svg'); }
    100% { background-image: none; background-size: 130%; }
}

</style>