const HomePage = {
  name: 'HomePage',
  template:
    '<div id="map" class="map-container">' +
    '<div class="map">' +
    '<svg\n' +
    '   xmlns:dc="http://purl.org/dc/elements/1.1/"\n' +
    '   xmlns:cc="http://creativecommons.org/ns#"\n' +
    '   xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"\n' +
    '   xmlns:svg="http://www.w3.org/2000/svg"\n' +
    '   xmlns="http://www.w3.org/2000/svg"\n' +
    '   xmlns:xlink="http://www.w3.org/1999/xlink"\n' +
    '   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"\n' +
    '   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"\n' +
    '   width="598.66394"\n' +
    '   height="593.01941"\n' +
    '   viewBox="0 0 598.66394 593.01943"\n' +
    '   version="1.1"\n' +
    '   id="svg8"\n' +
    '   inkscape:version="0.92.3 (unknown)"\n' +
    '   sodipodi:docname="map.svg">\n' +
    '  <defs id="defs2">' +
    '  </defs>' +
    '  <image\n' +
    '     y="-2.220446e-16"\n' +
    '     x="0"\n' +
    '     id="image877"\n' +
    '     xlink:href="./img/map.jpg"\n' +
    '     preserveAspectRatio="none"\n' +
    '     height="593.01941"\n' +
    '     width="598.66394" />\n' +
    '  <g\n' +
    '     inkscape:label="Layer 1"\n' +
    '     inkscape:groupmode="layer"\n' +
    '     id="layer1"\n' +
    '     transform="translate(-2.2886286,-1.8243716)" />\n' +
    '  <circle\n' +
    '     id="abrau"\n' +
    '     cx="150"\n' +
    '     cy="365"\n' +
    '     r="12"\n' +
    '     class="interacted abrau"' +
    '     @click="handleClick(\'abrau\')"/>\n' +
    '  <circle\n' +
    '     id="angurWaterfall"\n' +
    '     cx="354.85422"\n' +
    '     cy="556.40955"\n' +
    '     r="16"' +
    '     class="interacted agur"' +
    '     @click="handleClick(\'angurWaterfall\')"/>\n' +
    '  <circle\n' +
    '     id="ahun"\n' +
    '     cx="364.10715"\n' +
    '     cy="536.05511"\n' +
    '     r="8.727273"' +
    '     class="interacted"' +
    '     @click="handleClick(\'ahun\')"/>\n' +
    '  <circle\n' +
    '     id="ahtsu"\n' +
    '     cx="375.35715"\n' +
    '     cy="521.94794"\n' +
    '     r="8.727273"\n' +
    '     class="interacted"' +
    '     @click="handleClick(\'ahtsu\')"/>\n' +
    '  <circle\n' +
    '     id="ahsch"\n' +
    '     cx="379.81738"\n' +
    '     cy="549.07782"\n' +
    '     r="8.727273"\n' +
    '     class="interacted"' +
    '     @click="handleClick(\'ahsch\')"/>\n' +
    '  <circle\n' +
    '     id="azisch"\n' +
    '     cx="389.91888"\n' +
    '     cy="452.60825"\n' +
    '     r="8.727273"\n' +
    '     class="interacted"' +
    '     @click="handleClick(\'azisch\')"/>\n' +
    '  <circle\n' +
    '     id="voron"\n' +
    '     cx="400.35718"\n' +
    '     cy="534.9837"\n' +
    '     r="16"\n' +
    '     class="interacted voron"' +
    '     @click="handleClick(\'voron\')"/>\n' +
    '  <circle\n' +
    '     id="gardenMuseum"\n' +
    '     cx="347.85718"\n' +
    '     cy="532.30511"\n' +
    '     r="6.8225112"\n' +
    '     class="interacted"' +
    '     @click="handleClick(\'gardenMuseum\')"/>\n' +
    '  <circle\n' +
    '     id="lotus"\n' +
    '     cx="106.25"\n' +
    '     cy="272.84085"\n' +
    '     r="16"\n' +
    '     class="interacted lotus"' +
    '     @click="handleClick(\'lotus\')"/>\n' +
    '  <circle\n' +
    '     id="agepsta"\n' +
    '     cx="438.40619"\n' +
    '     cy="547.43628"\n' +
    '     r="8"\n' +
    '     class="interacted"' +
    '     @click="handleClick(\'agepsta\')"/>\n' +
    '  <circle\n' +
    '     id="kosa"\n' +
    '     cx="163.32143"\n' +
    '     cy="65.876553"\n' +
    '     r="15"\n' +
    '     class="interacted kosa"' +
    '     @click="handleClick(\'kosa\')"/>\n' +
    '  <circle\n' +
    '     id="guam"\n' +
    '     cx="369.6911"\n' +
    '     cy="442.12787"\n' +
    '     r="16"\n' +
    '     class="interacted guam"' +
    '     @click="handleClick(\'guam\')"/>\n' +
    '  <circle\n' +
    '     id="lakeKard"\n' +
    '     cx="452.16956"\n' +
    '     cy="546.93121"\n' +
    '     r="8"\n' +
    '     class="interacted"' +
    '     @click="handleClick(\'lakeKard\')"/>\n' +
    '  <circle\n' +
    '     id="kisel"\n' +
    '     cx="273.21429"\n' +
    '     cy="449.53726"\n' +
    '     r="15"\n' +
    '     class="interacted"' +
    '     @click="handleClick(\'kisel\')"/>\n' +
    '  <circle\n' +
    '     id="dolm"\n' +
    '     cx="200"\n' +
    '     cy="395.51941"\n' +
    '     r="10"\n' +
    '     class="interacted"\n' +
    '     @click="handleClick(\'dolm\')"/>\n' +
    '  <circle\n' +
    '     id="dant"\n' +
    '     cx="280.89285"\n' +
    '     cy="374.9837"\n' +
    '     r="14.428572"\n' +
    '     class="interacted"' +
    '     @click="handleClick(\'dant\')"/>\n' +
    '  <circle\n' +
    '     id="yasen"\n' +
    '     cx="202.43977"\n' +
    '     cy="135.4698"\n' +
    '     r="10.009154"\n' +
    '     class="interacted"' +
    '     @click="handleClick(\'yasen\')"/>\n' +
    '  <circle\n' +
    '     id="adov"\n' +
    '     cx="277.16061"\n' +
    '     cy="405.50986"\n' +
    '     r="10.009154"\n' +
    '     class="interacted"' +
    '     @click="handleClick(\'adov\')"/>\n' +
    '  <circle\n' +
    '     id="hansk"\n' +
    '     cx="212.1073"\n' +
    '     cy="117.64111"\n' +
    '     r="9"\n' +
    '     class="interacted"' +
    '     @click="handleClick(\'hansk\')"/>\n' +
    '  <circle\n' +
    '     id="ahtan"\n' +
    '     cx="65.912453"\n' +
    '     cy="260.41083"\n' +
    '     r="9"\n' +
    '     class="interacted"' +
    '     @click="handleClick(\'ahtan\')"/>\n' +
    '  <circle\n' +
    '     id="saltLake"\n' +
    '     cx="43.123108"\n' +
    '     cy="294.97809"\n' +
    '     r="8"\n' +
    '     class="interacted"' +
    '     @click="handleClick(\'saltLake\')"/>\n' +
    '  <circle\n' +
    '     id="karabet"\n' +
    '     cx="48.764606"\n' +
    '     cy="280.23505"\n' +
    '     r="8"\n' +
    '     class="interacted"' +
    '     @click="handleClick(\'karabet\')"/>\n' +
    '  <circle\n' +
    '     id="parus"\n' +
    '     cx="207.88838"\n' +
    '     cy="429.44894"\n' +
    '     r="8"\n' +
    '     class="interacted"' +
    '     @click="handleClick(\'parus\')"/>\n' +
    '  <circle\n' +
    '     id="induck"\n' +
    '     cx="296.22723"\n' +
    '     cy="430.16278"\n' +
    '     r="16"\n' +
    '     class="interacted induck"' +
    '     @click="handleClick(\'induck\')"/>\n' +
    '  <circle\n' +
    '     id="dub"\n' +
    '     cx="240.27029"\n' +
    '     cy="416.79654"' +
    '     r="12"\n' +
    '     class="interacted"' +
    '     @click="handleClick(\'dub\')"/>\n' +
    '  <circle\n' +
    '     id="imerit"\n' +
    '     cx="397.85715"\n' +
    '     cy="576.2337"\n' +
    '     r="9"\n' +
    '     class="interacted"' +
    '     @click="handleClick(\'imerit\')"/>\n' +
    '  <circle\n' +
    '     id="sosna"\n' +
    '     cx="195.17857"\n' +
    '     cy="415.69797"\n' +
    '     r="7"\n' +
    '     class="interacted"' +
    '     @click="handleClick(\'sosna\')"/>\n' +
    '  <circle\n' +
    '     id="waterfalls"\n' +
    '     cx="333.03571"\n' +
    '     cy="500.51941"\n' +
    '     r="11.464286"\n' +
    '     class="interacted"' +
    '     @click="handleClick(\'waterfalls\')"/>\n' +
    '  <circle\n' +
    '     id="hizi"\n' +
    '     cx="307.14285"\n' +
    '     cy="453.91226"\n' +
    '     r="10"\n' +
    '     class="interacted"' +
    '     @click="handleClick(\'hizi\')"/>\n' +
    '  <circle\n' +
    '     id="tuzla"\n' +
    '     cx="21.071429"\n' +
    '     cy="288.37659"\n' +
    '     r="9"\n' +
    '     class="interacted"' +
    '     @click="handleClick(\'tuzla\')"/>\n' +
    '</svg>' +
    '</div>' +
    '<div :class="infoClass">' +
    '<transition name="fade">' +
    '<div v-if="isInfo" class="card mb-3">\n' +
    '  <img class="card-img-top" :src="activePlace.src" :alt="activePlace.title">\n' +
    '  <div class="card-body">\n' +
    '    <h5 class="card-title">{{activePlace.title}}</h5>\n' +
    '    <p v-html="activePlace.description" class="card-text"></p>\n' +
    '    <button role="button" class="btn btn-outline-primary" @click="hidePlace">Закрыть</button>' +
    '  </div>\n' +
    '</div>' +
    '</transition>' +
    '</div>' +
    '</div>',
  data() {
    return {
      places: {
        abrau: {
          description:
            'The monument was erected in September in 2021 in Novorossiysk. The core of this three-part composition' +
            'depicts the moment the first detachment of marines reaches the shore of what would become a beachhead.' +
            'In the foreground stands Kunikov, shown at full height and dressed in a standard military uniform, having' +
            'already stepped onto the shore.The second part of the composition features a group of marines emerging from' +
            'the water, following their commander.Serving as a backdrop—and establishing a sense of spatial perspective—is' +
            'a wall of seawater that merges into the darkness of the night; it includes foaming, crashing waves and ' +
            'high - relief sculptures of landing craft approaching the shore, reported the Municipal Procurement Department' +
            ' of Novorossiysk.',
          src: './img/novo.jpg',
          title: 'Памятник в Новороссийске'
        },
        dolm: {
          description:
            'The memorial is installed in the historic part of the city’s embankment, in Victory Square ' +
            '(renamed for the anniversary as the 75th Anniversary of Victory Square).The location was chosen ' +
            'for a certain reason: Gelendzhik was one of the main bases for the training and rest of fighters.It ' +
            'was also here that the mortally wounded Tsezar Kunikov was brought in February 1943; he died there on ' +
            '14 February and was initially buried.The author of the composition “Monument to the Kunikovtsy” was ' +
            'Dmitry Lyndin, a sculptor from Rostov- on - Don and a member of the Union of Artists of Russia.The ' +
            'figures are made of bronze, and the composition is about 3 meters high.The sculptural composition ' +
            'depicts a group of Soviet naval landing sailors.The faces of the figures have a pronounced portrait ' +
            'resemblance to real historical prototypes, and the monument itself conveys the dynamism and harsh ' +
            'atmosphere of the combat work of the naval infantry.',
          src: './img/gele.jpg',
          title: 'Памятник в Геленджике'
        }
      },
      isInfo: false,
      activePlace: null
    }
  },
  computed: {
    infoClass: function () {
      return {
        info: true,
        info_active: this.isInfo
      }
    }
  },
  methods: {
    handleClick(placeName) {
      if (!this.isInfo) {
        if (this.places[placeName]) this.showPlace(this.places[placeName])
      }
    },
    showPlace(place) {
      this.activePlace = place
      this.isInfo = true

      setTimeout(() => {
        document.getElementById('map').scrollTo(0, 0)
      }, 400)
    },
    hidePlace() {
      this.isInfo = false
      this.activePlace = null
    }
  }
}
