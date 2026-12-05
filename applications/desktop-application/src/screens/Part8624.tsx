import { PageLink } from '../controls';
const imgApplicationSubmitted = "./assets/279bf65b-1a64-40e5-8552-5514e485cd0b.png";
const imgApplicationSubmitted1 = "./assets/20bdd200-b966-4ddd-9ca4-a463e65fdf44.png";
const imgPaperStencilIrregularCosmicOpening = "./assets/3690ab2a-2948-4503-8549-56f764dbd3e4.png";
const imgGalaxyCrimsonSupernovaComposition6 = "./assets/16e75243-1efe-49b6-a1dc-d68aa122d4b3.svg";
const imgInkCellularClusters = "./assets/ef73192d-d409-4352-8863-e70928fdfc33.svg";
const imgInkSatelliteDots = "./assets/36f25330-3717-40f2-9e6e-7143ff189658.svg";
const imgCurvedEnergyRibbon = "./assets/4a45f586-ac5d-442d-8f49-7fe3ce647252.svg";
const imgForegroundInkBubbles = "./assets/baaf920a-9f32-40c1-93e6-02342c1626c8.svg";
const imgCreamStarGlints = "./assets/2fe467c4-acdb-413b-9914-9ec9a4033068.svg";
export default function ApplicationSubmitted() {
    return (<div className="d0 d1 d2 d3" data-node-id="2108:8624" style={{ backgroundImage: `url("${imgApplicationSubmitted}"), url("${imgApplicationSubmitted1}"), linear-gradient(90deg, rgb(255, 244, 214) 0%, rgb(255, 244, 214) 100%), linear-gradient(90deg, rgb(255, 244, 214) 0%, rgb(255, 244, 214) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)` }} data-name="Application submitted">
      <div className="d4 d5 d6 d7 d8 d9" data-node-id="2108:8625" style={{ backgroundImage: "linear-gradient(121.65127250533564deg, rgb(33, 31, 110) 0%, rgb(71, 31, 135) 43.846%, rgb(13, 13, 38) 76.923%)" }} data-name="Galaxy / torn-paper window">
        <div className="d4 d138 d139 d247 d141" data-node-id="2108:8714" data-name="Galaxy / Crimson supernova / composition 6">
          <img alt="" className="d4 d31 d23 d32 d3" src={imgGalaxyCrimsonSupernovaComposition6}/>
        </div>
        <div className="d4 d5 d6 d7 d8 d9" data-node-id="2108:8761" data-name="Paper stencil / irregular cosmic opening">
          <img alt="" className="d4 d31 d23 d32 d3" height="2920" src={imgPaperStencilIrregularCosmicOpening} width="2880"/>
        </div>
      </div>
      <div className="d4 d10 d33 d12 d13 d248 d249 d36" data-node-id="2108:8763">
        <div className="d17 d37">
          <div className="d38 d7 d2 d39" data-name="Kirby krackle / paper edge">
            <div className="d4 d40" data-node-id="2108:8764" data-name="ink-cellular-clusters">
              <img alt="" className="d4 d31 d23 d32 d3" src={imgInkCellularClusters}/>
            </div>
            <div className="d4 d41" data-node-id="2108:8770" data-name="ink-satellite-dots">
              <img alt="" className="d4 d31 d23 d32 d3" src={imgInkSatelliteDots}/>
            </div>
            <div className="d4 d42" data-node-id="2108:8804" data-name="curved-energy-ribbon">
              <img alt="" className="d4 d31 d23 d32 d3" src={imgCurvedEnergyRibbon}/>
            </div>
            <div className="d4 d43" data-node-id="2108:8807" data-name="foreground-ink-bubbles">
              <img alt="" className="d4 d31 d23 d32 d3" src={imgForegroundInkBubbles}/>
            </div>
            <div className="d4 d44" data-node-id="2108:8814" data-name="cream-star-glints">
              <img alt="" className="d4 d31 d23 d32 d3" src={imgCreamStarGlints}/>
            </div>
          </div>
        </div>
      </div>
      <div className="d4 d250 d76 d251 d78 d53 d10 d54 d252 d56 d253 d7 d254 d255 d256 d257" data-node-id="2108:8819" data-name="Submission confirmation">
        <p className="d65 d66 d258 d69 d2 d64 d259 d260 d261" data-node-id="2108:8820">
          SUPERHERO TRYOUTS TBD
        </p>
        <p className="d65 d110 d258 d69 d2 d64 d259 d262 d261" data-node-id="2108:8821">
          Thanks for applying to HackAI. Your application is ready for the team to review.
        </p>
        <PageLink className="d75 d53 d115 d10 d56 d7 d263 d264 d2 d64" data-node-id="2108:8822" data-name="Back to cover" to="cover"><p className="d65 d66 d258 d69 d2 d64 d259 d234 d122 d74" data-node-id="2108:8823">
            BACK TO COVER
          </p></PageLink>
      </div>
    </div>);
}
