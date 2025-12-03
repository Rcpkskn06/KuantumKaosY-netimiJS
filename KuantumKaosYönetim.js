class KuantumNesnesi {
    constructor(id, tehlikeSeviyesi) {
        if (new.target === KuantumNesnesi) {
            throw new Error("KuantumNesnesi doğrudan oluşturulamaz (abstract davranış).");
        }

        this.id = id;
        this.stabilite = 100;  // başlangıç 100
        this.tehlikeSeviyesi = tehlikeSeviyesi;
    }

    setStabilite(value) {
        if (value < 0) this.stabilite = 0;
        else if (value > 100) this.stabilite = 100;
        else this.stabilite = value;
    }

    getStabilite() {
        return this.stabilite;
    }

    getId() {
        return this.id;
    }

    analizEt() {
        throw new Error("analizEt() alt sınıflarda override edilmeli!");
    }

    durumBilgisi() {
        return `[${this.id}] Stabilite: ${this.stabilite}`;
    }
}

class VeriPaketi extends KuantumNesnesi {
    constructor(id) {
        super(id, 1);
    }

    analizEt() {
        this.setStabilite(this.stabilite - Math.random() * 5);
        console.log(this.durumBilgisi());
    }
}

class KaranlikMadde extends KuantumNesnesi {
    constructor(id) {
        super(id, 2);
    }

    analizEt() {
        this.setStabilite(this.stabilite - Math.random() * 20);
        console.log("⚠ Karanlık madde risk analizi!");
        console.log(this.durumBilgisi());
    }
}

class AntiMadde extends KuantumNesnesi {
    constructor(id) {
        super(id, 3);
    }

    analizEt() {
        this.setStabilite(this.stabilite - Math.random() * 40);
        console.log("🚨 Anti madde kritik seviye analizi!");
        console.log(this.durumBilgisi());
    }
}

function kuantumNesnesiUret(id) {
    const r = Math.floor(Math.random() * 3);

    return r === 0 ? new VeriPaketi(id)
         : r === 1 ? new KaranlikMadde(id)
                   : new AntiMadde(id);
}

const nesne = kuantumNesnesiUret("Q-09A");

console.log("Oluşturulan:", nesne.constructor.name);
nesne.analizEt();

