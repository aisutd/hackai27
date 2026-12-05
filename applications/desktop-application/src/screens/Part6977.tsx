import { Choice } from '../controls';
const imgCutPaperInkSilhouette = "./assets/8b1d9b6e-922e-47c8-9905-080e933cd54f.svg";
const imgRadioUnselected = "./assets/1e7ef7bb-0f25-492b-98d8-d83d71f485bd.svg";
const imgCutOutTitleTab = "./assets/2b976373-af84-4c6d-ad26-32b3775a1f6c.svg";
export default function YourAiExperience() {
    return (<div className="d2 d3" data-node-id="2108:6977" data-name="YOUR AI EXPERIENCE">
      <div className="d4 d366 d290 d291 d367" data-node-id="2108:6978" data-name="Cut paper / ink silhouette">
        <div className="d4 d368">
          <img alt="" className="d31 d32 d3" src={imgCutPaperInkSilhouette}/>
        </div>
      </div>
      <div className="d4 d53 d10 d54 d194 d56 d369 d370 d197" data-node-id="2108:6985" data-name="What experience do you have with AI?">
        <div className="d53 d10 d56 d2 d64 d197" data-node-id="2108:6986" data-name="Field label">
          <p className="d65 d110 d198 d69 d2 d64 d199 d200 d197" data-node-id="2108:6987">
            <span className="d201">{`What experience do you have with AI? `}</span>
            <span className="d201 d202">*</span>
          </p>
        </div>
        <p className="d65 d203 d204 d69 d2 d64 d205 d206 d197" data-node-id="2108:6989">
          Choose the option that best describes your experience.
        </p>
        <div className="d53 d10 d56 d371 d2 d64 d197" data-node-id="2108:6990" data-name="Radio options">
          <div className="d53 d10 d54 d372 d56 d2 d64 d373" data-node-id="2108:6991" data-name="Options 1">
            <Choice className="d207 d327 d328 d78 d53 d10 d329 d12 d330 d2 d331 d64 d373" data-node-id="2108:6992" data-name="Used AI in personal, class, or extracurricular projects beyond general-purpose AI tools" fieldKey="2108:6985" value="Used AI in personal, class, or extracurricular projects beyond general-purpose AI tools" type="radio" iconClassName="d2 d64 d374" icon={<><img alt="" className="d4 d31 d23 d32 d3" src={imgRadioUnselected}/></>}><p className="d65 d110 d214 d69 d2 d64 d199 d300 d375" data-node-id="2108:6994">
                Used AI in personal, class, or extracurricular projects beyond general-purpose AI tools
              </p></Choice>
            <Choice className="d207 d327 d328 d78 d53 d10 d329 d12 d330 d2 d331 d64 d373" data-node-id="2108:6995" data-name="Attended AI workshops or had basic, non-hands-on exposure" fieldKey="2108:6985" value="Attended AI workshops or had basic, non-hands-on exposure" type="radio" iconClassName="d2 d64 d374" icon={<><img alt="" className="d4 d31 d23 d32 d3" src={imgRadioUnselected}/></>}><p className="d65 d110 d214 d69 d2 d64 d199 d300 d375" data-node-id="2108:6997">
                Attended AI workshops or had basic, non-hands-on exposure
              </p></Choice>
            <Choice className="d207 d327 d328 d78 d53 d10 d329 d12 d330 d2 d331 d64 d373" data-node-id="2108:6998" data-name="Never used AI" fieldKey="2108:6985" value="Never used AI" type="radio" iconClassName="d2 d64 d374" icon={<><img alt="" className="d4 d31 d23 d32 d3" src={imgRadioUnselected}/></>}><p className="d65 d110 d214 d69 d2 d64 d199 d300 d375" data-node-id="2108:7000">
                Never used AI
              </p></Choice>
            <Choice className="d207 d327 d328 d78 d53 d10 d329 d12 d330 d2 d331 d64 d373" data-node-id="2108:7001" data-name="Used LLMs (like ChatGPT), AI image generators, or similar tools" fieldKey="2108:6985" value="Used LLMs (like ChatGPT), AI image generators, or similar tools" type="radio" iconClassName="d2 d64 d374" icon={<><img alt="" className="d4 d31 d23 d32 d3" src={imgRadioUnselected}/></>}><p className="d65 d110 d214 d69 d2 d64 d199 d300 d375" data-node-id="2108:7003">
                Used LLMs (like ChatGPT), AI image generators, or similar tools
              </p></Choice>
            <Choice className="d207 d327 d328 d78 d53 d10 d329 d12 d330 d2 d331 d64 d373" data-node-id="2108:7004" data-name="Used AI in a professional or research setting beyond general-purpose AI tools" fieldKey="2108:6985" value="Used AI in a professional or research setting beyond general-purpose AI tools" type="radio" iconClassName="d2 d64 d374" icon={<><img alt="" className="d4 d31 d23 d32 d3" src={imgRadioUnselected}/></>}><p className="d65 d110 d214 d69 d2 d64 d199 d300 d375" data-node-id="2108:7006">
                Used AI in a professional or research setting beyond general-purpose AI tools
              </p></Choice>
          </div>
        </div>
      </div>
      <div className="d4 d311 d312 d313 d376" data-node-id="2108:7007" data-name="Cut-out title tab">
        <img alt="" className="d4 d31 d23 d32 d3" src={imgCutOutTitleTab}/>
      </div>
      <p className="d65 d4 d66 d377 d315 d69 d86 d112 d317 d74" data-node-id="2108:7009">
        YOUR AI EXPERIENCE
      </p>
    </div>);
}
