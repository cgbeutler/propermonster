<script lang="ts">
    import Die from '../../lib/Die.svelte';

    type DieData = { id :number, faces :number, result :number, active :boolean };
    type DieInstance = ReturnType<typeof Die>;

    let nextId = 0
    let diceData :Array<DieData> = $state([])
    let diceComps :Array<DieInstance | undefined> = $state([])
    function addDie( sides :number ) {
        diceData.push({
            id: nextId++,
            faces: sides,
            result: Infinity,
            active: false
        })
    }

    // Aggregate the current selection whenever it changes
    type DiceAgg = { active: number, sum: number, activeSum: number, low: number, high: number, activeLow: number, activeHigh: number } & Record<number, number>;
    const emptyAgg: DiceAgg = { active: 0, sum: 0, activeSum: 0, low: Infinity, high: -Infinity, activeLow: Infinity, activeHigh: -Infinity }
    const diceAgg = $derived(diceData.reduce( (agg, die) => {
        if (agg.hasOwnProperty( die.faces )) agg[die.faces] = agg[die.faces] + 1;
        else agg[die.faces] = 1;
        agg.sum += die.result;
        if (die.result < agg.low) agg.low = die.result;
        if (die.result > agg.high) agg.high = die.result;
        if (die.active) {
            agg.active = agg.active +1;
            agg.activeSum += die.result;
            if (die.result < agg.activeLow) agg.activeLow = die.result;
            if (die.result > agg.activeHigh) agg.activeHigh = die.result;
        }
        return agg;
    }, { ...emptyAgg } ))

    function toggleDice() {
        const select = diceAgg.active != diceData.length;
        diceData.forEach( d => d.active = select );
    }

    function rerollDice() {
        if (diceAgg.active == 0) diceComps.forEach( c => c?.roll() )
        else diceComps.forEach( c => c?.rollIfActive() )
    }

    function removeDice() {
        if (diceAgg.active == 0) diceData = [];
        else diceData = diceData.filter( d => !d.active );
    }

    function dieButtonLabel( sides :number, name :string ) :string {
        const count = diceAgg[sides] ?? 0;
        if (count == 0) return name;
        if (count > 9) return String(count);
        return count + name;
    }
</script>

<div class="page-break">
    <hr>
    <h1>Playtest Roller</h1>
    <hr>
</div>
<p>Roll pools of d20s and attack dice for playtesting.</p>

<div class="page">
    <h3 style="margin-bottom:0;">ADD DICE</h3>
    <hr class="underule">
    <div class="dice-button-box">
        <button type="button" class="die-button" onclick={()=>addDie(20)}
            style="background-image: url('/img/dice/d20-inverted.svg');">
            {dieButtonLabel(20, "d20")}
        </button>
        <button type="button" class="die-button" onclick={()=>addDie(-4)}
            style="background-image: url('/img/dice/d4-inverted.svg');">
            {dieButtonLabel(-4, "dA")}
        </button>
    </div>
    
    <div class="total-readout"><span>Total:&nbsp;{diceComps.length}</span> <span>Selected:&nbsp;{diceAgg.active}</span></div>

    <div class="operation-button-box">
        <button class="button-outlined" disabled={diceData.length <= 0} onclick={removeDice}> {diceAgg.active == 0 ? "Clear All" : "Clear " + String(diceAgg.active) } </button>
        <button class="button-outlined" disabled={diceData.length <= 0} onclick={toggleDice}> {diceAgg.active == diceData.length ? "Select None" : "Select All"} </button>
        <button class="button-outlined" disabled={diceData.length <= 0} onclick={rerollDice}> {diceAgg.active == 0 ? "Reroll All" : "Reroll " + String(diceAgg.active) } </button>
    </div>
    
    <div class="dice-box">
        {#each diceData as die, i (die.id)}
            <Die bind:this={diceComps[i]} faces={die.faces} bind:result={die.result} bind:active={die.active} />
        {/each}
    </div>
</div>

<style>

.dice-button-box {
    display: flex;
    flex-wrap: wrap;
    max-width: calc( 64px * 4 );
    margin: 10px auto;
    justify-content: center;
}
.die-button {
    display: inline-flex;
    background-color: transparent;
    background-repeat: no-repeat;
    background-position: center;
    background-size: cover;
    color: rgb(210, 210, 210);
    width: 64px;
    height: 64px;
    margin: 0px;
    border: 0px;
    padding: 0px;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    font-weight: bold;
    text-align: center;
}

.total-readout {
    font-size: 1em;
}
.total-readout > span {
    margin: 0 0.25em;
}

.operation-button-box {
    display: grid;
    min-height: 4em;
    max-width: calc( 1em*24 );
    grid-template-columns: 32% 32% 32%;
    justify-content: center;
    margin: 10px auto;
}

.dice-box {
    display: flex;
    flex-wrap: wrap;
    max-width: calc( 48px * 5 );
    min-height: 60px;
    margin: 10px auto 10px auto;
    justify-content: center;
}

.underule {
    max-width: 256px;
    border-color: rgb(88, 88, 88);
    margin: 0 auto 0 auto;
}

</style>