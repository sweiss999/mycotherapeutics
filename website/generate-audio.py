import asyncio
import edge_tts
import os

OUTPUT_DIR = "public/audio"

VOICES = {
    "en": "en-US-AndrewMultilingualNeural",
    "es": "es-ES-AlvaroNeural",
    "fr": "fr-FR-HenriNeural",
    "de": "de-DE-ConradNeural",
    "it": "it-IT-DiegoNeural",
    "pt": "pt-BR-AntonioNeural",
    "zh-CN": "zh-CN-YunxiNeural",
    "ja": "ja-JP-KeitaNeural",
    "ko": "ko-KR-InJoonNeural",
    "ar": "ar-SA-HamedNeural",
}

TEXTS = {
    "en": {
        "elephant": "Let me break this down for you in simple terms. Think of your body like a city. Every city needs a cleanup crew, workers who spot damaged buildings and clear them away before they cause bigger problems. Elephants have an incredible version of this system. They carry 20 copies of a gene called p53, sometimes called the guardian of your DNA. Humans only have one copy. This gene acts like a building inspector. It checks every cell for damage. When it finds something wrong, it calls in the cleanup crew. Elephants also have a backup system, an ancient gene called LIF6 that was essentially switched back on by evolution. It's like having a secondary emergency team on standby. So what does this mean for you? Certain natural compounds found in mushrooms and green tea have been studied for their ability to support this same guardian system in our bodies. They help your body's own inspectors and cleanup crews do their jobs more effectively. That's the idea behind the Elephant Strategy, supporting your body's natural ability to maintain healthy cells.",
        "molerat": "Let me explain this one in plain language. Imagine your body's cells are like houses in a neighborhood. There are rules about how close together you can build. You can't just keep building houses on top of each other. Your cells have similar rules. When a cell touches its neighbor, it gets a signal that says stop growing, there's no more room. This is called contact inhibition. Now, naked mole rats have a supercharged version of this system. They produce a special sticky substance called hyaluronan that's five times bigger than ours. Think of it like extra thick insulation between houses. It makes cells much more aware of their neighbors, so they stop growing earlier and more reliably. The result? Their tissues stay orderly and well organized for decades. What this means for you is that certain natural compounds from green tea, grapes, and other plants have been studied for their ability to support this same kind of orderly cell growth in our bodies. That's the Mole Rat Strategy, helping your cells respect their boundaries and grow in a healthy, organized way.",
        "whale": "Here's what this means in everyday terms. Your DNA is like an instruction manual for every cell in your body. Over time, that manual gets wear and tear, little typos and damage from everyday life. Your body has built in repair crews that constantly fix these errors and keep the instructions accurate. Bowhead whales are the masters of this. They live over 200 years, longer than any other mammal, and they have trillions more cells than we do. Scientists discovered they have souped up versions of DNA repair genes, plus extra copies of key maintenance genes. They also have high levels of a longevity gene called FOXO3, which is the same gene found in humans who live past 100. Think of it this way. If your cells are a library of books, the whale's system is like having extra librarians who are especially good at finding and fixing damaged pages before the information is lost. What this means for you is that certain natural compounds, like sulforaphane from broccoli seeds, resveratrol from grapes, and antioxidants from Chaga mushroom, have been studied for their ability to support these same DNA repair and stress resistance pathways in our own bodies. That's the Whale Strategy, helping your body keep its instruction manuals in the best possible shape.",
    },
    "es": {
        "elephant": "Permítame explicarle esto en términos sencillos. Piense en su cuerpo como una ciudad. Toda ciudad necesita un equipo de limpieza, trabajadores que detecten edificios dañados y los retiren antes de que causen problemas mayores. Los elefantes tienen una versión increíble de este sistema. Llevan 20 copias de un gen llamado p53, a veces llamado el guardián de su ADN. Los humanos solo tienen una copia. Este gen actúa como un inspector de edificios: revisa cada célula en busca de daños. Cuando encuentra algo mal, llama al equipo de limpieza. Los elefantes también tienen un sistema de respaldo, un gen antiguo llamado LIF6 que fue reactivado por la evolución. Es como tener un equipo de emergencia secundario en espera. Entonces, ¿qué significa esto para usted? Ciertos compuestos naturales que se encuentran en los hongos y el té verde han sido estudiados por su capacidad para apoyar este mismo sistema guardián en nuestros cuerpos.",
        "molerat": "Déjeme explicar esto en lenguaje sencillo. Imagine que las células de su cuerpo son como casas en un vecindario. Hay reglas sobre qué tan cerca se puede construir. No se puede seguir construyendo casas unas encima de otras. Sus células tienen reglas similares. Cuando una célula toca a su vecina, recibe una señal que dice: deja de crecer, no hay más espacio. Esto se llama inhibición por contacto. Los topos desnudos tienen una versión superpoderosa de este sistema. Producen una sustancia especial llamada hialuronano que es cinco veces más grande que la nuestra. Piense en ello como un aislamiento extra grueso entre las casas. Ciertos compuestos naturales del té verde, las uvas y otras plantas han sido estudiados por su capacidad para apoyar este mismo tipo de crecimiento celular ordenado en nuestros cuerpos.",
        "whale": "Esto es lo que significa en términos cotidianos. Su ADN es como un manual de instrucciones para cada célula de su cuerpo. Con el tiempo, ese manual sufre desgaste, pequeños errores y daños de la vida diaria. Su cuerpo tiene equipos de reparación integrados que constantemente corrigen estos errores. Las ballenas boreales son las maestras en esto. Viven más de 200 años y tienen billones de células más que nosotros. Los científicos descubrieron que tienen versiones mejoradas de genes de reparación de ADN, además de copias extra de genes de mantenimiento clave. Lo que esto significa para usted es que ciertos compuestos naturales han sido estudiados por su capacidad para apoyar estas mismas vías de reparación del ADN en nuestros propios cuerpos.",
    },
    "fr": {
        "elephant": "Laissez-moi vous expliquer cela en termes simples. Pensez à votre corps comme à une ville. Chaque ville a besoin d'une équipe de nettoyage, des travailleurs qui repèrent les bâtiments endommagés et les éliminent avant qu'ils ne causent de plus gros problèmes. Les éléphants ont une version incroyable de ce système. Ils portent 20 copies d'un gène appelé p53, parfois appelé le gardien de votre ADN. Les humains n'en ont qu'une seule copie. Ce gène agit comme un inspecteur de bâtiments. Il vérifie chaque cellule pour détecter les dommages. Certains composés naturels présents dans les champignons et le thé vert ont été étudiés pour leur capacité à soutenir ce même système gardien dans nos corps. C'est l'idée derrière la Stratégie de l'Éléphant.",
        "molerat": "Permettez-moi d'expliquer cela simplement. Imaginez que les cellules de votre corps sont comme des maisons dans un quartier. Il y a des règles sur la proximité des constructions. Vos cellules ont des règles similaires. Quand une cellule touche sa voisine, elle reçoit un signal qui dit arrête de grandir. C'est ce qu'on appelle l'inhibition de contact. Les rats-taupes nus ont une version surpuissante de ce système. Ils produisent une substance spéciale appelée hyaluronane qui est cinq fois plus grande que la nôtre. Certains composés naturels du thé vert et des raisins ont été étudiés pour leur capacité à soutenir ce même type de croissance cellulaire ordonnée dans nos corps.",
        "whale": "Voici ce que cela signifie en termes simples. Votre ADN est comme un manuel d'instructions pour chaque cellule de votre corps. Au fil du temps, ce manuel subit de l'usure. Votre corps dispose d'équipes de réparation intégrées qui corrigent constamment ces erreurs. Les baleines boréales sont les maîtres en la matière. Elles vivent plus de 200 ans. Les scientifiques ont découvert qu'elles possèdent des versions améliorées des gènes de réparation de l'ADN. Certains composés naturels ont été étudiés pour leur capacité à soutenir ces mêmes voies de réparation de l'ADN dans nos propres corps.",
    },
    "de": {
        "elephant": "Lassen Sie mich das in einfachen Worten erklären. Stellen Sie sich Ihren Körper wie eine Stadt vor. Jede Stadt braucht ein Aufräumteam. Elefanten haben eine unglaubliche Version dieses Systems. Sie tragen 20 Kopien eines Gens namens p53, manchmal als Wächter Ihrer DNA bezeichnet. Menschen haben nur eine Kopie. Dieses Gen wirkt wie ein Gebäudeinspektor. Bestimmte natürliche Verbindungen in Pilzen und grünem Tee wurden auf ihre Fähigkeit untersucht, dieses Schutzsystem in unserem Körper zu unterstützen. Das ist die Idee hinter der Elefanten-Strategie.",
        "molerat": "Lassen Sie mich das in einfacher Sprache erklären. Stellen Sie sich die Zellen Ihres Körpers wie Häuser in einer Nachbarschaft vor. Es gibt Regeln darüber, wie nah man bauen darf. Ihre Zellen haben ähnliche Regeln. Nacktmulle haben eine verstärkte Version dieses Systems. Sie produzieren eine spezielle Substanz namens Hyaluronan, die fünfmal größer ist als unsere. Bestimmte natürliche Verbindungen aus grünem Tee und Trauben wurden auf ihre Fähigkeit untersucht, dieses geordnete Zellwachstum in unserem Körper zu unterstützen.",
        "whale": "Hier ist, was das im Alltag bedeutet. Ihre DNA ist wie eine Bedienungsanleitung für jede Zelle Ihres Körpers. Grönlandwale sind die Meister darin. Sie leben über 200 Jahre. Wissenschaftler entdeckten, dass sie verbesserte Versionen von DNA-Reparaturgenen besitzen. Bestimmte natürliche Verbindungen wurden auf ihre Fähigkeit untersucht, diese DNA-Reparaturwege in unserem eigenen Körper zu unterstützen.",
    },
    "it": {
        "elephant": "Permettetemi di spiegarvelo in termini semplici. Pensate al vostro corpo come a una città. Ogni città ha bisogno di una squadra di pulizia. Gli elefanti hanno una versione incredibile di questo sistema. Portano 20 copie di un gene chiamato p53, a volte chiamato il guardiano del vostro DNA. Gli esseri umani ne hanno solo una copia. Alcuni composti naturali presenti nei funghi e nel tè verde sono stati studiati per la loro capacità di supportare questo stesso sistema nel nostro corpo. Questa è l'idea alla base della Strategia dell'Elefante.",
        "molerat": "Permettetemi di spiegare questo in parole semplici. Immaginate che le cellule del vostro corpo siano come case in un quartiere. Ci sono regole su quanto vicino si può costruire. I ratti talpa nudi hanno una versione potenziata di questo sistema. Producono una sostanza speciale chiamata ialuronano che è cinque volte più grande della nostra. Alcuni composti naturali dal tè verde e dall'uva sono stati studiati per supportare questo tipo di crescita cellulare ordinata nel nostro corpo.",
        "whale": "Ecco cosa significa in termini quotidiani. Il vostro DNA è come un manuale di istruzioni per ogni cellula del corpo. Le balene boreali sono le maestre in questo. Vivono oltre 200 anni. Gli scienziati hanno scoperto che possiedono versioni potenziate dei geni di riparazione del DNA. Alcuni composti naturali sono stati studiati per la loro capacità di supportare questi stessi percorsi di riparazione del DNA nel nostro corpo.",
    },
    "pt": {
        "elephant": "Deixe-me explicar isso em termos simples. Pense no seu corpo como uma cidade. Toda cidade precisa de uma equipe de limpeza. Os elefantes têm uma versão incrível deste sistema. Eles carregam 20 cópias de um gene chamado p53, às vezes chamado de guardião do seu DNA. Os humanos têm apenas uma cópia. Certos compostos naturais encontrados em cogumelos e chá verde foram estudados por sua capacidade de apoiar este mesmo sistema em nossos corpos. Essa é a ideia por trás da Estratégia do Elefante.",
        "molerat": "Deixe-me explicar isso de forma simples. Imagine que as células do seu corpo são como casas em um bairro. Existem regras sobre quão perto você pode construir. As ratazanas-toupeiras-nuas têm uma versão superpoderosa deste sistema. Elas produzem uma substância especial chamada hialuronano que é cinco vezes maior que a nossa. Certos compostos naturais do chá verde e das uvas foram estudados por sua capacidade de apoiar este mesmo tipo de crescimento celular ordenado em nossos corpos.",
        "whale": "Aqui está o que isso significa em termos do dia a dia. Seu DNA é como um manual de instruções para cada célula do seu corpo. As baleias-da-groenlândia são mestras nisso. Vivem mais de 200 anos. Cientistas descobriram que elas possuem versões aprimoradas de genes de reparo de DNA. Certos compostos naturais foram estudados por sua capacidade de apoiar essas mesmas vias de reparo de DNA em nossos próprios corpos.",
    },
    "zh-CN": {
        "elephant": "让我用简单的语言为您解释。把您的身体想象成一座城市。每座城市都需要一支清洁队伍，他们发现受损的建筑物并在造成更大问题之前将其清除。大象拥有这个系统的不可思议的版本。它们携带一个叫做p53的基因的20个副本，有时被称为您DNA的守护者。人类只有一个副本。蘑菇和绿茶中发现的某些天然化合物已被研究证明能够支持我们体内的这一守护系统。这就是大象策略背后的理念，支持您身体维持健康细胞的天然能力。",
        "molerat": "让我用简单的话解释这一点。想象一下您身体的细胞就像社区里的房子。有关于能建多近的规则。裸鼹鼠拥有这个系统的超级增强版。它们产生一种特殊的物质叫做透明质酸，比我们的大五倍。绿茶、葡萄和其他植物中的某些天然化合物已被研究证明能支持我们体内这种有序的细胞生长。这就是鼹鼠策略。",
        "whale": "以下是这在日常生活中的含义。您的DNA就像身体每个细胞的说明书。弓头鲸是这方面的大师。它们能活200多年。科学家发现它们拥有增强版的DNA修复基因。某些天然化合物已被研究证明能支持我们自身体内的这些DNA修复途径。这就是鲸鱼策略。",
    },
    "ja": {
        "elephant": "簡単な言葉で説明させてください。あなたの体を都市のように考えてみてください。すべての都市にはクリーンアップチームが必要です。象はこのシステムの驚くべきバージョンを持っています。彼らはp53と呼ばれる遺伝子のコピーを20個持っています。これはDNAの守護者と呼ばれることもあります。人間は1つしか持っていません。キノコや緑茶に含まれる特定の天然化合物は、私たちの体内のこの同じ守護システムをサポートする能力について研究されてきました。これがエレファント戦略の背後にある考え方です。",
        "molerat": "簡単な言葉で説明させてください。あなたの体の細胞を近所の家のように想像してください。どれだけ近くに建てられるかについてのルールがあります。ハダカデバネズミはこのシステムの強化版を持っています。彼らはヒアルロン酸と呼ばれる特別な物質を生産します。それは私たちのものの5倍の大きさです。緑茶やブドウからの特定の天然化合物は、私たちの体内でこの秩序ある細胞成長をサポートする能力について研究されてきました。",
        "whale": "日常的な言葉で説明します。あなたのDNAは体のすべての細胞の取扱説明書のようなものです。ホッキョククジラはこの分野のマスターです。200年以上生きます。科学者たちは、彼らがDNA修復遺伝子の強化版を持っていることを発見しました。特定の天然化合物は、私たち自身の体内でこれらのDNA修復経路をサポートする能力について研究されてきました。",
    },
    "ko": {
        "elephant": "간단한 용어로 설명해 드리겠습니다. 여러분의 몸을 도시라고 생각해 보세요. 모든 도시에는 청소 팀이 필요합니다. 코끼리는 이 시스템의 놀라운 버전을 가지고 있습니다. 그들은 p53이라는 유전자의 사본을 20개 가지고 있습니다. 이것은 때때로 DNA의 수호자라고 불립니다. 인간은 단 하나의 사본만 가지고 있습니다. 버섯과 녹차에서 발견되는 특정 천연 화합물은 우리 몸에서 이와 같은 수호 시스템을 지원하는 능력에 대해 연구되었습니다. 이것이 코끼리 전략의 배경 아이디어입니다.",
        "molerat": "쉬운 말로 설명해 드리겠습니다. 여러분 몸의 세포를 동네의 집들이라고 상상해 보세요. 얼마나 가까이 지을 수 있는지에 대한 규칙이 있습니다. 벌거숭이두더지쥐는 이 시스템의 강화된 버전을 가지고 있습니다. 그들은 히알루론산이라는 특별한 물질을 생산하는데, 이것은 우리 것보다 다섯 배나 큽니다. 녹차와 포도의 특정 천연 화합물은 우리 몸에서 이런 종류의 질서 있는 세포 성장을 지원하는 능력에 대해 연구되었습니다.",
        "whale": "일상적인 용어로 설명하겠습니다. 여러분의 DNA는 몸의 모든 세포를 위한 설명서와 같습니다. 북극고래는 이 분야의 대가입니다. 200년 이상 살 수 있습니다. 과학자들은 그들이 DNA 수리 유전자의 강화된 버전을 가지고 있다는 것을 발견했습니다. 특정 천연 화합물은 우리 자신의 몸에서 이러한 DNA 수리 경로를 지원하는 능력에 대해 연구되었습니다.",
    },
    "ar": {
        "elephant": "دعني أشرح لك هذا بعبارات بسيطة. فكر في جسمك كمدينة. كل مدينة تحتاج إلى فريق تنظيف. الفيلة لديها نسخة مذهلة من هذا النظام. تحمل عشرين نسخة من جين يسمى بي خمسة وثلاثين، ويسمى أحيانًا حارس الحمض النووي الخاص بك. البشر لديهم نسخة واحدة فقط. بعض المركبات الطبيعية الموجودة في الفطر والشاي الأخضر تمت دراستها لقدرتها على دعم نفس نظام الحماية في أجسامنا. هذه هي الفكرة وراء استراتيجية الفيل.",
        "molerat": "دعني أشرح هذا بلغة بسيطة. تخيل أن خلايا جسمك مثل المنازل في حي سكني. هناك قواعد حول مدى قرب البناء. فئران الخلد العارية لديها نسخة معززة من هذا النظام. تنتج مادة خاصة تسمى الهيالورونان أكبر بخمس مرات من مادتنا. بعض المركبات الطبيعية من الشاي الأخضر والعنب تمت دراستها لقدرتها على دعم هذا النوع من النمو الخلوي المنظم في أجسامنا.",
        "whale": "إليك ما يعنيه هذا بعبارات يومية. الحمض النووي الخاص بك مثل دليل التعليمات لكل خلية في جسمك. حيتان القطب الشمالي هي الأساتذة في هذا. تعيش أكثر من مئتي عام. اكتشف العلماء أنها تمتلك نسخًا محسنة من جينات إصلاح الحمض النووي. بعض المركبات الطبيعية تمت دراستها لقدرتها على دعم نفس مسارات إصلاح الحمض النووي في أجسامنا.",
    },
}


async def generate(lang, strategy, text, voice):
    filename = f"{strategy}-{lang}.mp3"
    filepath = os.path.join(OUTPUT_DIR, filename)
    if os.path.exists(filepath) and os.path.getsize(filepath) > 1000:
        print(f"  SKIP {filename} (already exists)")
        return
    communicate = edge_tts.Communicate(text, voice, rate="-5%", pitch="+5Hz")
    await communicate.save(filepath)
    size = os.path.getsize(filepath) / 1024
    print(f"  OK   {filename} ({size:.0f}KB)")


async def main():
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    for lang, strategies in TEXTS.items():
        voice = VOICES[lang]
        print(f"\n[{lang}] Voice: {voice}")
        for strategy, text in strategies.items():
            await generate(lang, strategy, text, voice)
    print("\nDone!")


if __name__ == "__main__":
    asyncio.run(main())
