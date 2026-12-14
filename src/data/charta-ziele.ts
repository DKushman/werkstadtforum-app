/** Die 79 Ziele der Charta 2040, sortiert nach den neun Themenfeldern der Charta (wie im PDF). Texte 1:1 aus der Charta (PDF), Quelle: charta-original.json. Kurztitel sind nur Orientierung. */

export type Ziel = { n: number; title: string; text: string; original?: string };

export type Thema = {
  id: string;
  nav: string;
  title: string;
  sub: string;
  intro: string;
  kpi: { value: string; text: string };
  tone: "blue" | "green" | "yellow" | "purple" | "coral" | "dark" | "brown";
  forum: string;
  ziele: Ziel[];
};

export const themen: Thema[] = [
  {
    id: "mobilitaet",
    nav: "Mobilität",
    title: "Mobilität",
    sub: "Schneller hin, sauber unterwegs.",
    intro:
      "Unterwegs sein soll in der City West einfach, sauber und schnell sein. Bus und Bahn sind das Rückgrat, die Straßen gehören wieder mehr den Menschen zu Fuß und auf dem Rad.",
    kpi: { value: "10 %", text: "Nur noch so viele Wege sollen mit dem eigenen Auto gemacht werden." },
    tone: "blue",
    forum: "/forum?thema=mobilitaet",
    ziele: [
      { n: 1, title: "Mehr Fuß, Bus und Rad", text: "Die City West ist noch vernetzter. Der ÖPNV ist massiv ausgebaut, neue intermodale Hubs etabliert, die Attraktivität des Fuß- und Radverkehrs stark gesteigert und der Pkw zunehmend durch attraktive Alternativen ersetzt. Im Ergebnis wird folgender Modal Split realisiert (Fuß = 35 %; ÖPNV = 30 %; Rad/Mikro = 25 %; MIV = 10 %)." },
      { n: 2, title: "Weniger Autoverkehr", text: "Die City West ist ein emissionsarmer Raum. In der City West gibt es autofreie Räume, insbesondere in den Seitenstraßen. Der Kurfürstendamm, die Tauentzienstraße, der Kaiserdamm und die Kantstraße sind weniger durch privaten Kfz-Verkehr belastet, da die Zufahrt in die City West durch eine dynamische City-Maut reguliert wird. Im Ergebnis sinkt die Verkehrsbelastung (durchschnittliche tägliche Verkehrsstärke DTV) im Durchschnitt um 40 % gegenüber den heutigen Mengen im Kfz-Verkehr." },
      { n: 3, title: "Bus alle 3 Minuten", text: "Die City West ist ein hochwertiger ÖPNV-Knotenpunkt. Investitionen und ein starker qualitativer und quantitativer Ausbau der U-Bahn und emissionsfreier Busse machen den öffentlichen Verkehr für Alle attraktiver. Ergänzt wird der ÖPNV durch emissionsfreie Shuttles für die letzte Meile. Im Ergebnis verkehren an Werktagen tagsüber die Busse auf den wichtigen Relationen (Kurfürstendamm, Kantstraße, etc.) in einem Drei-Minuten-Takt." },
      { n: 4, title: "Halb so viele Parkplätze", text: "Die City West bewirtschaftet ihre Parkräume. Zudem ist das Parken dezentral in multifunktionalen Sammelgaragen gebündelt. Der öffentliche Parkraum in den Seitenstraßen ist als Konsequenz um 50 % reduziert, freigewordene Flächen werden Fußgängern und Radfahrern zurückgegeben. Der ehemalige Straßenraum ist ein erlebbarer, hochwertiger und nutzbarer Freiraum." },
      { n: 5, title: "30.000 Fahrradstellplätze", text: "Die City West setzt konsequent auf den Ausbau von Radinfrastruktur. Neben gut ausgebauten Radwegen und der Aufwertung von Querungsstellen bestehen Kapazitäten für attraktives Fahrradparken sowie Bike & Ride im Umfang von rd. 30.000 Fahrrad-Stellplätzen an zentralen Orten und wichtigen Knoten des ÖPNV." },
      { n: 6, title: "Plätze zum Bleiben", text: "Die City West bietet ein Netz von attraktiven öffentlichen Räumen. Der umgestaltete Hardenbergplatz ist das Entrée in die City West und bindet den aufgewerteten Breitscheidplatz, die Tauentzienstraße und den Kurfürstendamm mit ein. Öffentliche Räume sind mikro-klimatisch angepasst gestaltet, bieten eine kuratierte Aufenthaltsqualität und laden zum Flanieren und Verweilen ein." },
      { n: 7, title: "Lieferungen über Umschlagplätze", text: "Die City West organisiert ihre Logistik über ein Netz neuer Logistik-Hubs. Diese Hubs sind u.a. am ICC, dem Hardenbergplatz, am S-Bahnhof Jungfernheide und am Adenauerplatz verortet. Kleinere Verteiler-Hubs versorgen den Einzelhandel und die Kieze mit Waren. Autonome und elektrisch angetriebene Cargo-Shuttles verkehren zwischen den Wohnquartieren, den Einzelhandelsstandorten und den Hubs. Im Ergebnis reduziert das die Lkw-Lieferverkehre um 20 %." },
      { n: 8, title: "Platz für Drohnen", text: "Die City West weist anflugfähige Räume (Drone Zones) aus. Im Zuge jedes neuen Bauvorhabens ab 5.000 m² muss geprüft werden, inwiefern ein Drohnenanflugplatz hergestellt werden kann und sinnvoll ist. Zudem sollen alle neuen Bauvorhaben ab 5.000 m² BGF, die Erschließung und Anlieferung auf dem eigenen Grundstück organisieren." },
      { n: 9, title: "Stadt und Investoren zahlen gemeinsam", text: "In der City West kooperieren die öffentliche Hand und private Investoren in Hinblick auf die Qualifizierung des öffentlichen Raumes. Durch Kooperationen von privater und städtischer Seite wird in öffentliche Räume investiert, um diese gestalterisch aufzuwerten. Private Investoren bringen rund 20 % der erforderlichen Investitionssummen für Maßnahmen im direkten Projektumfeld ein. Eine gemeinsame Betreiberplattform stellt Effektivität und Qualitätsorientierung der gemeinsamen Mittel und Maßnahmen langfristig sicher." },
    ],
  },
  {
    id: "stadtoekologie",
    nav: "Stadtökologie & Bauen",
    title: "Stadtökologie und Nachhaltiges Bauen",
    sub: "Mehr Grün, weniger Hitze.",
    intro:
      "Großstadt und Klimaschutz sind kein Widerspruch. Mit viel Grün, kluger Technik und sparsamem Bauen soll die City West zum Vorbild für den klimagerechten Umbau der Stadt werden.",
    kpi: { value: "2040", text: "Dann ist die City West klimaneutral. Zehn Jahre vor der Gesamtstadt." },
    tone: "green",
    forum: "/forum?thema=stadtoekologie",
    ziele: [
      { n: 10, title: "Stadt auf allen Etagen", text: "Die City West ist multifunktional und mehrdimensional. Ihre Grün- und Freiflächen sind nicht nur ebenerdig offen – in allen Etagen finden sich öffentlich und vielfältig nutzbare und allen sozialen Gruppen zugängliche Flächen. Erdgeschosszonen, Dachflächen und Terrassen in verschiedenen Etagen sind attraktiv gestaltet, nachhaltig geplant und langfristig gepflegt, um Raum für Kultur, Sport, Freizeit und urbane Landwirtschaft zu bieten." },
      { n: 11, title: "Regen bleibt vor Ort", text: "Die City West betreibt ein nachhaltiges und innovatives Regenwassermanagement, um das Niederschlagswasser nah am natürlichen Wasserkreislauf vor Ort zu halten. Regenwasser wird möglichst gespeichert und den horizontalen und vertikalen Grünflächen zugeführt, um das Mikroklima der Stadt zu verbessern. Auch (regenwassergespeiste) Befeuchtungsanlagen und Wasserbecken zur Kühlung der Stadt sind in der gesamten City West platziert." },
      { n: 12, title: "Trinkwasser sparen", text: "In der City West wird wertvolles Trinkwasser eingespart, indem Regen- oder Grauwasser als Brauchwasser eingesetzt werden – zum Beispiel für die Bewässerung von Freiflächen und Fassadenbegrünung, Spülung und Reinigung. Jedes Neubauvorhaben prüft die Regenwassernutzung. Jedes neue mischgenutzte Hochhausprojekt ab 20 Stockwerken prüft den wirtschaftlichen Einsatz von Grauwasserrecycling und wassersparenden Armaturen." },
      { n: 13, title: "Lebensraum für Tiere", text: "Die City West ist eine lebende Stadtnatur. Ihre Freianlagen, Dächer und Fassaden bieten der Artenvielfalt wertvolle Lebensräume. Jedes Projekt macht der Umwelt fassaden- oder dachintegrierte Angebote (standort- und artengerechte Begrünung, Nistkästen, Schotterflächen, Insektenhotels, etc.) und setzt bei der Gestaltung von Freiflächen auf einheimische Baumarten." },
      { n: 14, title: "Klimaneutral bis 2040", text: "Die City West als Stadtteil ist in der Gesamtbilanz bis 2040 klimaneutral im Sinne des Pariser Abkommens – zehn Jahre vor der Gesamtstadt. In der City West werden alle neuen Gebäude ab sofort klimaneutral entwickelt." },
      { n: 15, title: "Strom vom eigenen Dach", text: "In der City West nutzen alle Neubauprojekte erneuerbare Energiepotenziale vor Ort und speichern überschüssige Energie oder speisen sie ins Netz ein. So helfen sie aktiv, die Energiewende umzusetzen. Alle Neubauten installieren ausreichend Photovoltaik, Solarthermie und Windkraft auf Dach- oder Fassadenflächen, um in der Bilanz mindestens 20 % des eigenen Strombedarfs zu decken. Wenn dies nicht auf dem Grundstück möglich ist, wird ein Ausgleich innerhalb der City West geschaffen – zum Beispiel durch Installation von Photovoltaik an fremden Gebäuden. Bestandsgebäude beziehen Strom und Wärme aus erneuerbaren Energien." },
      { n: 16, title: "Bauen im Kreislauf", text: "In der City West werden alle Bauprojekte für die Kreislaufwirtschaft ausgelegt. Durch gesunde, nachhaltige Baustoffe und intelligente Bauweisen wird die City West als Rohstofflager verstanden. In allen Bauvorhaben sind mindestens 50 % der Baumaterialien recycelt, nachwachsend oder wiederverwendbar und verfügen über Umweltproduktdeklaration oder Nachhaltigkeitssiegel." },
      { n: 17, title: "Weniger Frischbeton", text: "In der City West wird der Einsatz von aufwändig hergestelltem Frischbeton verringert, indem alle Neubauvorhaben standardmäßig mehr als 30 % ihres Betons durch Recycling-Beton oder umweltfreundliche Beton-Alternativen ersetzen oder stattdessen auf Leichtbau-Tragwerke (z.B. aus Holz oder Recycling-Stahl) setzen." },
      { n: 18, title: "Hochhäuser ohne Sturm", text: "In der City West entstehende Hochhäuser dürfen Komfort und Sicherheit auf Straßenebene nicht gefährden. Für alle Gebäude, die deutlich über die umliegende Bebauung herausragen, wird daher eine Windkomfort- und Gefahrenstudie durchgeführt, die das Erdgeschoss im Umfeld des Gebäudes betrachtet und gefährliche Fallwinde und problematische Turbulenzen vorbeugt und vermeidet." },
      { n: 19, title: "Fassaden, die mehr können", text: "In der City West tragen Fassaden nicht nur zur Schönheit der Stadt bei, sondern schaffen mehr. Glasfassaden werden möglichst vogelsicher ausgeführt (vor allem auf der Höhe von benachbarter Begrünung, da dort der Großteil der Kollisionen stattfindet) und schützen so die Artenvielfalt. Fassaden werden strukturiert oder schallabsorbierend ausgeführt, um die städtische Lärmbelastung zu reduzieren, oder tragen durch innovative Beschichtungen und Bauweisen zur Reinigung der Luft bei." },
      { n: 20, title: "Grün gegen Hitze", text: "Die City West ist eine grüne Stadt mit gutem, gesundem Stadtklima. Durch Entsiegelung von Oberflächen, Begrünung von 20 % der Fassadenflächen, intensive Begrünung von 80 % der Dachflächen, helle Oberflächen und Wasserspiele im öffentlichen Raum wird der urbane Hitzeinseleffekt reduziert und ein angenehmes Stadtklima geschaffen. Sollte die Erfüllung der Flächenvorgaben in einem Projekt nicht möglich sein (etwa aus technischen Gründen), wird ein Ausgleich innerhalb der City West hergestellt – zum Beispiel durch Übernahme von Flächenpatenschaften oder Sponsoring von Begrünung an fremden Gebäuden." },
      { n: 21, title: "Raum für Experimente", text: "In der City West werden innovative und experimentelle Nutzungen, Technologien, Bauweisen und Baumaterialien eingesetzt - das Erfolgreichste und Innovativste befindet sich in der City West. Der Bezirk ermöglicht gezielt Innovation in Spiel-, Erlebnis- und Aufenthaltsflächen, an Fassaden, in neuen Nutzungen, wie Urban Farming (horizontal und vertikal, Aquaponik, „Wald an der Wand“), und in Baustoffen, wie zum Beispiel bioreaktive Fassadenmaterialien und wachsende Baustoffe." },
      { n: 22, title: "Platz für Experimente", text: "In der City West werden 50 % der ausgewiesenen Freiflächen in allen Ebenen mindestens temporär für neue und experimentelle Nutzungen zur Verfügung gestellt." },
    ],
  },
  {
    id: "kreislaufstadt",
    nav: "Kreislaufstadt",
    title: "Kreislaufstadt",
    sub: "Reparieren, teilen, weiterverwenden.",
    intro:
      "Weniger wegwerfen, mehr erleben: Die City West setzt auf Repair-Cafés, Mehrweg und Veranstaltungen, die ohne Müllberge auskommen.",
    kpi: { value: "Jeder", text: "Neubau erstellt schon in der Planung eine Abfallbilanz." },
    tone: "brown",
    forum: "/forum?thema=kreislaufstadt",
    ziele: [
      { n: 23, title: "Reparieren statt wegwerfen", text: "Die City West unterstützt Bewegungen zur Abfallreduktion und Entwicklung einer modernen Kreislaufwirtschaft. Indem sie gerade an ihren zentralen Flaniermeilen am Kurfürstendamm und an der Tauentzienstraße sowie deren Seitenstraßen aktiv die Ansiedlung nachhaltiger Start-ups, Foodsharing-, Repair- und Tauschcafés und die Umsetzung neuer Mehrwegmodelle fördert, zeigt sie, wie Ressourcenschonung Mainstream wird. Rücknahme-, Reparatur-, Sharing- und Tauschmodelle sind überall in der City West etabliert." },
      { n: 24, title: "Einkaufen mit Zukunft", text: "Die City West als Shopping-Standort engagiert sich für neue, ressourceneffiziente und innovative Einkaufserlebnisse. Touristen und Touristinnen aus aller Welt können am Kurfürstendamm und an der Tauentzienstraße lokale und kundenindividuelle Produktion, additive Fertigung (sog. 3D-Druck) und nachhaltige Produktwerkstoffe erleben, die am Forschungsstandort Campus Charlottenburg entwickelt werden." },
      { n: 25, title: "Erlebnisse statt Konsum", text: "Die City West kommuniziert verstärkt ihr Angebot an Events und Erlebnissen und entkoppelt damit das „gute Leben“ vom materiellen Ressourcenverbrauch. So finden Bewohner und Bewohnerinnen sowie Touristen und Touristinnen zu allen Jahreszeiten kulturelle und freizeitbezogene Angebote im Innen- und Außenraum: von Theater- und Tanzveranstaltungen über Museen, Galerien und religiöse Gemeinschaften, Gastronomie und Clubs bis hin zum Rundgang „Tag der offenen Tür“ der UdK, dem Berlin-Marathon, zu Stadtspaziergängen und Sportangeboten." },
      { n: 26, title: "Saubere Events", text: "Die City West als Veranstaltungsort und Heimat der Messe trägt eine besondere Verantwortung für nachhaltige Eventgestaltung. Um die Nutzung von Einwegartikeln schrittweise abzuschaffen und den CO2-Fußabdruck von Catering, Dekoration und Event-Mobilität zu reduzieren, baut der Bezirk mit seinen Partnern und Partnerinnen ein Informationsangebot für nachhaltige Veranstaltungen auf. Dabei wird Wissen um regionale Produzenten und Produzentinnen, Mehrwegartikel, Recyclingartikel, fleischreduziertes bzw. vegetarisches und Bio-Catering sowie mobilitätsoptimierte Event-Praxis verbreitet und systematisch in öffentliche und gewerbliche Veranstaltungen eingebracht." },
      { n: 27, title: "Weniger Bauschutt", text: "In der City West wird für jeden Neubau im Planungsprozess eine Abfallbilanz erstellt. Es wird für alle gewerblichen und mischgenutzten Immobilien ein freiwilliges Abfall-Monitoring eingeführt, das Planung und Umsetzung gegenüberstellt und einen Anreiz zur Senkung der Abfallmenge gibt." },
    ],
  },
  {
    id: "digitalisierung",
    nav: "Digitalisierung",
    title: "Digitalisierung",
    sub: "Smart, aber für alle.",
    intro:
      "Schnelles Netz, offene Daten und ein digitales 3D-Modell der City West. Wichtig dabei: Wer kein Smartphone hat, wird nicht abgehängt.",
    kpi: { value: "3D", text: "Die ganze City West als Digitaler Zwilling, offen für alle." },
    tone: "dark",
    forum: "/forum?thema=digitalisierung",
    ziele: [
      { n: 28, title: "Vorreiter beim Mobilfunk", text: "Die City West ist und bleibt ein technischer Pionier. Sie baut aktiv starke Partnerschaften auf, um beim Ausbau von Mobilfunk im 5G-Standard Vorreiter zu sein. Dafür werden beispielsweise öffentliche Infrastrukturen wie Straßenlaternen und Hinweisschilder als Trägerstrukturen für Kleinzellen (sog. Small Cells) bereitgestellt und geeignete zusätzliche Makrostandorte (z.B. Flachdächer und Dachkanten) gesucht." },
      { n: 29, title: "Daten für bessere Entscheidungen", text: "Die City West setzt Digitalisierung ein, um datenbasiert bessere Entscheidungen zu treffen und dadurch die Lebensqualität von Bürgern und Bürgerinnen sowie Besucher und Besucherinnen zu verbessern. Durch die Nutzung von Daten aus Gebäuden, Umwelt und Verkehr werden der Energie- und Rohstoffeinsatz reduziert sowie Aufenthaltsqualität und Flächeneffizienz verbessert." },
      { n: 30, title: "Schnelles Internet für alle", text: "Die City West besitzt zur funktionierenden Arbeit im Home Office ein ausreichend starkes Glasfasernetz und baut dieses konsequent aus, um eine Netzüberlastung auch in Zeiten starker Beanspruchung zu vermeiden." },
      { n: 31, title: "Offene Stadtdaten", text: "Die City West besitzt eine Smart City Plattform (Monitoring- und Visualisierungssystem) für bezirksbezogene Daten, welche in der Hoheit des Bezirks liegt und auch für die Öffentlichkeit nutzbar ist. Relevante Daten werden durch Umweltsensorik und freiwillige Bereitstellung von öffentlichen und privaten Partnern und Partnerinnen generiert: zum Beispiel Lärm in Seitenstraßen durch Großveranstaltungen, Verkehrsaufkommen, Luftqualität, Energieverbrauch von Gebäuden, aber auch Ort und Anzahl von Kulturevents und Veranstaltungen, freie Wohnungen, offene Job-Stellen, gemeldete Straßenschäden, Besuchendenzahlen oder aktuelle Baustellen. Über diese zentrale Smart City Plattform werden aktuelle Informationen und Trends auf einen Blick sichtbar. Alle Daten werden anonymisiert und den gültigen Datenschutzrichtlinien entsprechend geführt. Die City West als Wissenschaftsstandort ist offen für die Erprobung neuer Technologien - in dafür ausgewiesenen Räumen und unter Beachtung aller gültigen Datenschutzrichtlinien. Räume für Innovation werden gemeinsam mit Zivilgesellschaft und Wissenschaft erkundet." },
      { n: 32, title: "Die City West als 3D-Modell", text: "Die City West besitzt einen „Digitalen Zwilling“, der durch den Bezirk verwaltet wird. Der Digitale Zwilling ist ein dreidimensionales, digitales Modell der Stadt, das mit Daten aus der Smart City Plattform und anderen Quellen verknüpft ist. Alle Gebäude und wesentliche Infrastrukturen der City West werden hier abstrahiert – oder mithilfe der Eigentümer und Eigentümerinnen detaillierter – erfasst. Durch den Digitalen Zwilling werden Daten aus der Smart City Plattform visualisiert und neue Informationen erfasst. Geplante Neubauten werden hier visualisiert und auf Auswirkungen geprüft (zum Beispiel gestalterische Einfügung, Verschattung). Der Digitale Zwilling ermöglicht die Entwicklung und Erprobung von digitalen Angeboten der City West." },
      { n: 33, title: "Shoppen vom Sofa", text: "Die City West ist mittels einer öffentlich, über das Internet zugänglichen Version ihres Digitalen Zwillings der erste voll durch Virtual Reality erfahrbare Stadtteil. Indem Gewerbe- und Kulturtreibende der City West ihre digitalen Angebote mit dem Digitalen Zwilling verknüpfen, ist es möglich, bei einem virtuellen, tagesaktuellen Schaufensterbummel am Kurfürstendamm einzukaufen, ohne das Haus zu verlassen. Insbesondere die zentralen Shopping-Bereiche werden digitalisiert, doch auch das Streaming von Live Events (zum Beispiel Konzerte) ist über die Virtual City West möglich." },
      { n: 34, title: "Mehr sehen mit dem Handy", text: "Die City West nutzt und erforscht die Potenziale von Augmented Reality, um die Erlebnisqualität der City West noch zu steigern. Augmented Reality ist die Überlagerung digitaler Information über das real Gesehene, etwa durch Smartphones. Anwendungen wie virtuelle Kunst im öffentlichen Raum, historische Informationen und Visualisierungen des Stadtteils, Anzeige aktueller Angebote, virtuelle Produktpräsentationen, Spiele und Events bereichern die City West. Auch in der Bauleitplanung und der Öffentlichkeitsbeteiligung wird Augmented Reality eingesetzt, um Bauprojekte vor Ort zu visualisieren. Der Bezirk richtet einen regelmäßigen „Runden Tisch“ ein, um Augmented Reality Aktivitäten in der City West zu koordinieren und ihnen eine gemeinsame Kommunikationsplattform zu bieten." },
      { n: 35, title: "Neubauten denken digital", text: "In der City West reicht jedes neue Bauvorhaben zur Erlangung der Baugenehmigung auch einen Digitalisierungsplan ein, um den optimalen Ausbau der smarten, virtuellen und augmentierten City West zu unterstützen. Darin werden zum einen die technischen Voraussetzungen, zum Beispiel Anschluss an digitale Infrastruktur, Bereitstellung von Makrostandorten für 5G-Sendemasten oder angestrebte Wiredscore-Zertifizierung genannt. Zum anderen wird beschrieben, welche Schnittstellen zur Smart City Plattform der City West, zum Digitalen Zwilling und dessen Online-Angebot beabsichtigt sind. Zusätzlich werden bereits beabsichtigte Augmented Reality und sonstige digitale Angebote beschrieben." },
      { n: 36, title: "Testfeld für neue Technik", text: "Die City West als Innovations- und Wissenschaftsstandort ist offen für die Erprobung neuer und vielfältiger Technologien. Experimentierräume werden gemeinsam mit Zivilgesellschaft, Forschung und weiteren Partnern und Partnerinnen erkundet. Beispiele sind Living Labs auf dem Campus Charlottenburg, Künstliche Intelligenz zur Steuerung von Ampelschaltungen, smarte Geschäftshäuser an der Tauentzienstraße oder digital gestützte Citizen Science (Bürgerwissenschafts-)Projekte in den Kiezen. Dabei gilt ein besonderes Interesse Digitalisierungsprojekten zur Förderung von Gesellschaft und Nachhaltigkeit. Projekte zur Förderung von Gesundheit, Klimaschutz, Kreislaufwirtschaft, Barrierefreiheit und Generationengerechtigkeit sind daher besonders gefragt." },
      { n: 37, title: "Niemand wird abgehängt", text: "Die City West setzt auf Inklusion und Sicherheit in der Digitalisierung. Das bedeutet, dass die Digitalisierung nicht dazu führt, dass Personengruppen ohne Digitalpräsenz oder -kompetenz ausgeschlossen werden. Die City West ist analog und ohne Hilfsmittel voll erlebbar." },
    ],
  },
  {
    id: "nutzungen",
    nav: "Nutzungen",
    title: "Nutzungen",
    sub: "Der Mensch steht im Mittelpunkt.",
    intro:
      "Gebäude an Straßen und Plätzen sollen sich öffnen: für Begegnung, Kurse und Versammlungen. Und es braucht Orte, an denen man sein kann, ohne etwas kaufen zu müssen.",
    kpi: { value: "0 €", text: "So viel soll es kosten, die Stadt zu erleben." },
    tone: "yellow",
    forum: "/forum?thema=nutzungen",
    ziele: [
      { n: 38, title: "Wohnen und Arbeiten unter einem Dach", text: "Hybride Nutzungen (Wohnen & Arbeiten) bezogen auf Gebäude und Etagen sind rechtlich zulässig. Gebäudetechnisch wird auf künftige Flexibilität und den Erhalt der funktionalen Mischung in den Nutzungen geachtet. Das bedeutet eine robuste Universalität etwa im Verhältnis von jeweiliger Fläche und vertikaler Erschließung." },
      { n: 39, title: "Orte der Begegnung", text: "Die City West pflegt ihre Orte der Begegnung und des sozialen Austauschs. Diese tragen somit zu einer lebendigen Gesellschaft bei." },
      { n: 40, title: "Ruhe gehört dazu", text: "Es besteht in der City West eine spürbare und bewusst gestaltete Trennung zwischen eher öffentlichen und eher privaten Quartieren, um Rückzugsorte zu schaffen für unbeobachtetes privates Leben." },
      { n: 41, title: "Stadt ohne Kaufzwang", text: "Die City West soll ein Ort sein, in dem auch stadtarme Menschen in der Stadt wohnen, leben und sich bewegen können. Diese müssen die Chance haben, Stadt zu konsumieren, ohne Geld dafür aufzubringen. Die entsprechende Ausgestaltung konsumfreier Orte zum Verweilen sowie Veranstaltungen ohne Konsumzwang tragen zur Realisierung dieses Ziels bei." },
    ],
  },
  {
    id: "wohnen",
    nav: "Wohnen & Soziales",
    title: "Wohnen & Soziale Stadt",
    sub: "Platz für alle. Auch ohne dickes Konto.",
    intro:
      "In der City West ist Wohnen teuer. Damit hier trotzdem alle leben können, braucht es neue Wohnungen, bezahlbare Mieten und Wohnformen für jedes Alter.",
    kpi: { value: "20.000", text: "neue Wohnungen bis 2040." },
    tone: "coral",
    forum: "/forum?thema=wohnen",
    ziele: [
      { n: 42, title: "Neubau zahlt ein", text: "Die City West fördert die soziale Gerechtigkeit, indem bei neuen Bauprojekten in den Wohnungsbaufonds eingezahlt wird, was langfristig den Neubau von kommunalem und sozialem Wohnraum stärkt." },
      { n: 43, title: "1.000 Wohnungen pro Jahr", text: "Die Neubautätigkeit in der City West steigt auf 1.000 Wohnungen im Jahr, was dazu führt, dass bis zum Jahr 2040 20.000 neue Wohnungen entstanden sind. Der Typus Apartmentwohnen (Senioren, Studierende, temporäres Wohnen) entlastet dabei die Bestände im konventionellen Mietwohnungsbau." },
      { n: 44, title: "Wohnen in den Seitenstraßen", text: "Die City West schafft und stärkt vorzugsweise in ihren Seitenstraßen das Wohnen und fördert Projekte für das altersgerechte Wohnen, im Besonderen das Mehrgenerationen-Wohnen, um dem hohen Anteil an über 60-Jährigen gerecht zu werden." },
      { n: 45, title: "Bezahlbare Mieten sichern", text: "Der Anteil der mietpreisgebundenen Wohnungen sinkt in der City West nicht unter 6 %, um eine soziale Verträglichkeit weiterhin sicher zu stellen. Zusätzlich wird ein langfristig gepflegter Bestand von rund 5.000 mietpreisgedämpften Wohnungen entwickelt." },
      { n: 46, title: "Für jeden die passende Wohnung", text: "Die City West bietet unterschiedliche Bau- und Wohnraumtypologien für das Wohnen an.\na. Mietwohnung (Freier Markt, Sozialwohnungen)\nb. Eigentumswohnung (auch Zweitwohnung)\nc. Apartmentwohnen / Micro-Wohnen\nd. Wohnen für Studierende\ne. Mehrgenerationen-Wohnen\nf. Seniorenwohnen" },
      { n: 47, title: "Normale Mietwohnungen bleiben", text: "In der City West besteht unverändert ein hoher Anteil an konventionellen, unmöblierten Mietwohnungen (mindestens 80 % im Gesamtgebiet), was zur Erhaltung der bestehenden Strukturen und zur Sicherung familiengerechter Wohnungsschnitte beiträgt." },
      { n: 48, title: "Apartments, wo es dicht ist", text: "In der City West existiert ein hoher Anteil (15 %) an regulärem Apartment-Wohnen in den Verdichtungsbereichen, was den Druck auf konventionelle Mietwohnungen vermindert." },
      { n: 49, title: "Homeoffice mitgedacht", text: "Die City West bietet durch entsprechende Grundrisslösungen in allen Wohnformen die Möglichkeit, die berufliche Tätigkeit auch im Home Office auszuüben." },
      { n: 50, title: "Jede Wohnung mit Balkon", text: "In der City West verfügt jede Wohneinheit zur Hebung der Wohnqualität über einen Balkon, eine Terrasse oder eine Loggia." },
    ],
  },
  {
    id: "gewerbe",
    nav: "Gewerbe & Forschung",
    title: "Gewerbe, Büro, Bildung & Forschung",
    sub: "Shoppen, arbeiten, forschen.",
    intro:
      "Shoppen, essen, arbeiten, forschen: Die City West lebt von dieser Mischung. Künftig soll sie stärker auf Messe, Forschung und Bildung setzen.",
    kpi: { value: "2 Mio. m²", text: "zusätzliche Bürofläche sind möglich." },
    tone: "blue",
    forum: "/forum?thema=gewerbe",
    ziele: [
      { n: 51, title: "Büros, wo man gut hinkommt", text: "Der weitere Umkreis des Breitscheidplatzes und Wittenbergplatzes, der Kurfürstendamm und seine Seitenstraßen sowie die angrenzenden Quartiere nahe des Ernst-Reuter-Platzes, der Standort Messe/ICC wie auch etliche andere kleinere Kernbereiche sind wegen verkehrlicher Erreichbarkeit und Wirtschaftsgeschichte sehr gut geeignete Bürostandorte. Insgesamt stellt die City West mit dem Ziel einer neuen Unique Selling Proposition (Messe, Forschung, Bildung) zusätzliche Büroflächenpotenziale in einer Größenordnung von bis zu zwei Millionen qm bereit." },
      { n: 52, title: "Messe, Forschung, Bildung", text: "Die City West richtet ihre ökonomische Unique Selling Proposition (USP) neu aus und legt dabei starkes Gewicht auf Messe, Forschung und Bildung, auch über die vorhandenen Standorte in diesen Clustern hinaus, um dauerhaft wettbewerbsfähig zu sein." },
      { n: 53, title: "Handel mit Plan", text: "Die City West pflegt weiterhin ein attraktives Einzelhandels- und Erlebnisangebot, indem stärker als bislang alle Verkaufsflächen zielgruppenscharf kuratiert und damit qualifiziert werden. Hierfür ist eine privat-öffentliche Gesellschaft mitverantwortlich, die planungsrechtlich stimulierend und ökonomisch ausgleichend tätig ist." },
      { n: 54, title: "Mehr als Einkaufen", text: "Die City West definiert ihre ökonomische USP zusätzlich über ihr vielfältiges Erlebnisangebot in Bereichen wie dem Einzelhandel, der Gastronomie- und Barkultur oder dem Freizeit- und Kulturangebot, wie z.B. Theater, Kinos, Museen, Galerien, religiöse Gemeinschaften, Bibliotheken und dem Zoo." },
      { n: 55, title: "Fünf Stärken", text: "Die ökonomische USP der City West ergibt sich aus\na. Life Science, Gesundheit, Klima (Forschung, Innovation)\nb. Bauwesen (Städtebau)\nc. Internationalem Austausch (Messe)\nd. Einzelhandel und Gastronomie (Versorgung, Lebensgefühl)\ne. Kulturellen Angeboten (Kunst, Kultur und Bildung)" },
      { n: 56, title: "Lebendige Erdgeschosse", text: "In der City West fokussieren sich aktivierbare Erdgeschosslagen besonders stark auf die Frequenzlagen für\na. Öffentliches Leben und sozialen Austausch (öffentliche und halböffentliche Räume)\nb. Kultur und Event\nc. Vielfältiges und differenziertes Konsumangebot" },
      { n: 57, title: "Räume ohne Kaufzwang", text: "In der City West tragen konsumfrei nutzbare Räumlichkeiten (auch an zentralen Standorten), z.B. in Erdgeschossen, zu sozialem Austausch und einem unabhängigen Angebot von Kunst und Kreativität bei. Dies wird durch entsprechende Fonds ermöglicht." },
      { n: 58, title: "Forschung am ICC", text: "Die City West erhält - neben dem Universitätscampus - am ICC einen weiteren Standort der Wissenschaft und Forschung." },
      { n: 59, title: "Offene Hörsäle", text: "Bildungsangebote in der City West sind – regelmäßig und breit kommuniziert – temporär frei zugänglich (Open Academies). Die Vernetzung der Akteure in diesem Bereich wird aktiv gefördert." },
    ],
  },
  {
    id: "kultur",
    nav: "Kultur",
    title: "Kultur",
    sub: "Vom Staatsballett bis zum Club.",
    intro:
      "Die City West war mal das Zentrum des Berliner Nachtlebens. Daran will sie anknüpfen: mit Hochkultur, Clubs und allem dazwischen.",
    kpi: { value: "3 Kulturen", text: "ein Ort: Hoch-, Pop- und Subkultur." },
    tone: "purple",
    forum: "/forum?thema=kultur",
    ziele: [
      { n: 60, title: "Ein neues Kulturzentrum", text: "Die City West ist ein neues kulturelles Zentrum und vereint Hoch-, Pop- und Subkultur sowie kirchliche/religiöse Gemeindearbeit und andere populäre Kultureinrichtungen und -aktivitäten." },
      { n: 61, title: "Räume ohne Plan", text: "Die City West stärkt ihre Identität und kulturelle Prägung durch die Implementierung von unbeplanten Räumen, die sich die Stadtgesellschaft nutzbar machen kann." },
      { n: 62, title: "Clubs retten", text: "Die City West knüpft besonders im Bereich Musik an ihre historische Vorreiterrolle an, die sowohl Clubs wie „Badewanne“, „Old Eden“, „Big Apple“ und „Dschungel“, aber auch zahlreiche Aufführungsorte der Musik ausmachten. Die City West integriert in ihre gewerbliche Entwicklung auch die bestehende Clubszene, um das weitere Clubsterben zu verhindern und dem etablierten, berlintypischen Nachtleben Raum zu bieten." },
      { n: 63, title: "Tanzen fördern", text: "Tanzen als kulturell universale Kommunikation wird in der City West in besonderer Weise gefördert. Getragen wird dieses Ziel von einem Fonds. Die Räume hierfür liegen in Erd- und Untergeschossen." },
      { n: 64, title: "Kreativmaschine Charlottenburg", text: "Die City West gibt im Bereich Tanz dem Staatsballett ein festes Zuhause und stellt den Rest des Hauses interdisziplinär als „Kreativmaschine Charlottenburg“ mit Ateliers und Proberäumen zur Verfügung." },
      { n: 65, title: "Bühne für die Festspiele", text: "Die City West hat in der Darstellenden Kunst nun insbesondere durch die Verstetigung der Nutzung des Hauses der Berliner Festspiele ein neues Gewicht im Bezirk." },
      { n: 66, title: "Plätze als Bühnen", text: "Die City West ertüchtigt diverse Plätze konzeptionell, um auch mit Tribünen als Expositionsorte der Off-Kultur dienen zu können." },
      { n: 67, title: "Kunst im Shuttle", text: "Der Kulturraum City West beginnt bereits in seinen Shuttles, in denen es Platz für Klang- und/oder bildnerische Installationen gibt." },
      { n: 68, title: "Kreativlabor von UdK und TU", text: "In der City West besteht insbesondere durch Verschränkung von UdK und TU ein Kreativlabor, was Kreativität und Technik vereint und in Form von Accelerators und Pop-ups die Möglichkeit bekommt sich zu entwickeln und darzustellen." },
    ],
  },
  {
    id: "staedtebau",
    nav: "Städtebau & Architektur",
    title: "Städtebau und Architektur",
    sub: "Wie die Stadt aussieht.",
    intro:
      "Die City West ist seit über 100 Jahren ein Stück Großstadt. Dieser Charakter soll bleiben und weiterwachsen: mit schönen Plätzen, lebendigen Fassaden und mehr Höhe statt Fläche.",
    kpi: { value: "3 Etagen", text: "prägen das Straßenbild, großzügig wie bei den historischen Vorbildern." },
    tone: "brown",
    forum: "/forum?thema=staedtebau",
    ziele: [
      { n: 69, title: "Stadt statt Speckgürtel", text: "Die City West hilft durch ihren innovativen Städtebau dabei die Reurbanisierung zu fördern und die Suburbanisierung zu stoppen." },
      { n: 70, title: "Echte Großstadt", text: "Die City West stärkt ihre Zentrenfunktion und schafft urbane Strukturen durch großstädtische Dichte, bauliche Masse und funktionale Komplexität." },
      { n: 71, title: "Lieber hoch als breit", text: "Die City West setzt primär auf vertikale Verdichtung, um Baulandentwicklung auf Naturböden sowie Grün- und Freiflächen zu vermeiden, die stadträumliche Identität zu erhalten und den historischen Stadtsockel zu schützen. Das schließt jedoch behutsame horizontale Entwicklung nicht aus." },
      { n: 72, title: "Gebäude, die mitwachsen", text: "Die City West plant im Neubau Gebäude mit Grundrissen, die flexibel in ihrer Nutzung sind und sich an die wechselnden Bedürfnisse anpassen." },
      { n: 73, title: "Der Stadtplatz ist zurück", text: "Die City West gibt dem Stadtplatz seine sinnstiftende Bedeutung zurück, wodurch bestehende Begegnungsorte mit höchster räumlicher Qualität und Attraktivität sowie einem identitätsstiftenden Charakter gestärkt und gefestigt werden und neue entstehen." },
      { n: 74, title: "Schatten und Arkaden", text: "Die City West implementiert Verschattungselemente im öffentlichen Raum und an den Fassaden von öffentlichen wie privaten Gebäuden. Eine mögliche Variante ist die gezielte Arkadierung der Erdgeschosszonen an öffentlichen Freiräumen. Sie erhöht die Aufenthalts- und Flanierqualität und trägt zum Schutz vor Wind und Wetter sowie der Sommerhitze bei. Darüber hinaus vermitteln sie ein Gefühl von Sicherheit und Geborgenheit. Sie bilden dementsprechend die attraktivsten Orte zum Verweilen, Treffen und zur Kommunikation und bieten einen Überblick über das Geschehen im öffentlichen Raum. Durch die Verschränkung mit belebten Erdgeschosszonen, wird die Aufenthaltsqualität der öffentlichen Räume erhöht und zu deren Vitalisierung beigetragen." },
      { n: 75, title: "Fassaden mit Charakter", text: "Die City West bietet in den Randzonen der Straßen und Plätze vielfältige gegliederte, strukturierte und abwechslungsreich gestaltete Fassaden sowie Eingänge und Erker mit Vor- und Rücksprüngen, mit Pfeilern und Stufen und risalitartigen Vorbauten. Die ersten drei Etagen sind in Anlehnung an die historischen Vorbilder der City West in Proportion und Maßstab und in Abhängigkeit zur Gebäudehöhe großzügig ausgeformt. Die verwendeten Materialien erfüllen höchste Standards in Bezug auf nachhaltige Prinzipien und ästhetische Anforderungen an eine zeitgemäße und elegante Innenstadt. Im Umkehrschluss dazu ist beispielsweise von glatten, unstrukturierten und geschlossenen Fassaden und Eingängen etc. grundsätzlich abzusehen. In diesen Randbereichen der Straßen und Plätze, schaffen einfassende Fassaden der Gebäude ideale Aufenthaltszonen für die Bürger und Bürgerinnen der Stadt." },
      { n: 76, title: "Arkaden und Balkone fördern", text: "Um dies voranzutreiben, streicht die City West die Sondernutzungsgebühr für Arkaden, Balkone sowie auskragende Elemente und fördert deren Bau." },
      { n: 77, title: "Dächer ohne Technikkästen", text: "In der City West müssen Dachflächen von Technik freigehalten werden. Von dieser Regelung ausgenommen sind Anlagen zur Energieerzeugung." },
      { n: 78, title: "Bauausstellung für Hochhäuser", text: "Die City West strebt für die auf Basis dieser Ziele in einem Rahmenplan zu definierenden Potenzialflächen für Höhenentwicklung die IBA Hochhaus mit dem Titel „Metropolitane Zeichen im großstädtischen Kontext“ an, die das Ziel hat, modellhaft die Umsetzung der hier definierten Ziele im Kontext von Hochhäusern zu sichern." },
      { n: 79, title: "Schönheit als Maßstab", text: "Bei jeder architektonischen wie stadträumlichen Neuschöpfung ist der ästhetische Anspruch an Schönheit und Harmonie, der über die reine Zweckbestimmung hinauszielt, stets der bestimmende Maßstab. Denn die Ästhetik ist nicht von der Kunst zu trennen, so auch nicht von der Architektur, die ihrer Definition nach Raumkunst ist." },
    ],
  },
];
