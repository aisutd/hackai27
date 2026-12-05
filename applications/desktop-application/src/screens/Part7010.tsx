import { Choice } from '../controls';
const imgCutPaperInkSilhouette = "./assets/1c3b26d5-e74b-4a40-bec0-de962f008be4.svg";
const imgRadioUnselected = "./assets/1e7ef7bb-0f25-492b-98d8-d83d71f485bd.svg";
const imgCutOutTitleTab = "./assets/b02c560b-1f05-41f7-a9b0-6dde74854d2d.svg";
export default function HackathonsJobSearch() {
    return (<div className="d2 d3" data-node-id="2108:7010" data-name="HACKATHONS & JOB SEARCH">
      <div className="d4 d378 d290 d291 d367" data-node-id="2108:7011" data-name="Cut paper / ink silhouette">
        <img alt="" className="d4 d31 d23 d32 d3" src={imgCutPaperInkSilhouette}/>
      </div>
      <div className="d4 d53 d10 d379 d56 d369 d370 d197" data-node-id="2108:7018" data-name="Hackathons and job search">
        <div className="d53 d10 d54 d194 d56 d2 d64 d380" data-node-id="2108:7019" data-name="How many hackathons have you attended?">
          <div className="d53 d10 d56 d2 d64 d380" data-node-id="2108:7020" data-name="Field label">
            <p className="d65 d110 d198 d69 d2 d64 d199 d200 d380" data-node-id="2108:7021">
              <span className="d201">{`How many hackathons have you attended? `}</span>
              <span className="d201 d202">*</span>
            </p>
          </div>
          <div className="d53 d10 d381 d56 d371 d2 d64 d380" data-node-id="2108:7023" data-name="Radio options">
            <div className="d53 d10 d54 d372 d56 d2 d64 d382" data-node-id="2108:7024" data-name="Options 1">
              <Choice className="d207 d327 d328 d78 d53 d10 d329 d12 d330 d2 d331 d64 d382" data-node-id="2108:7025" data-name="0" fieldKey="2108:7019" value="0" type="radio" iconClassName="d2 d64 d374" icon={<><img alt="" className="d4 d31 d23 d32 d3" src={imgRadioUnselected}/></>}><p className="d65 d110 d214 d69 d2 d64 d199 d300 d383" data-node-id="2108:7027">
                  0
                </p></Choice>
              <Choice className="d207 d327 d328 d78 d53 d10 d329 d12 d330 d2 d331 d64 d382" data-node-id="2108:7028" data-name="1" fieldKey="2108:7019" value="1" type="radio" iconClassName="d2 d64 d374" icon={<><img alt="" className="d4 d31 d23 d32 d3" src={imgRadioUnselected}/></>}><p className="d65 d110 d214 d69 d2 d64 d199 d300 d383" data-node-id="2108:7030">
                  1
                </p></Choice>
            </div>
            <div className="d53 d10 d54 d372 d56 d2 d64 d382" data-node-id="2108:7031" data-name="Options 2">
              <Choice className="d207 d327 d328 d78 d53 d10 d329 d12 d330 d2 d331 d64 d382" data-node-id="2108:7032" data-name="2" fieldKey="2108:7019" value="2" type="radio" iconClassName="d2 d64 d374" icon={<><img alt="" className="d4 d31 d23 d32 d3" src={imgRadioUnselected}/></>}><p className="d65 d110 d214 d69 d2 d64 d199 d300 d383" data-node-id="2108:7034">
                  2
                </p></Choice>
              <Choice className="d207 d327 d328 d78 d53 d10 d329 d12 d330 d2 d331 d64 d382" data-node-id="2108:7035" data-name="3+" fieldKey="2108:7019" value="3+" type="radio" iconClassName="d2 d64 d374" icon={<><img alt="" className="d4 d31 d23 d32 d3" src={imgRadioUnselected}/></>}><p className="d65 d110 d214 d69 d2 d64 d199 d300 d383" data-node-id="2108:7037">
                  3+
                </p></Choice>
            </div>
          </div>
        </div>
        <div className="d53 d10 d54 d194 d56 d2 d64 d380" data-node-id="2108:7038" data-name="Are you currently looking for internships or jobs?">
          <div className="d53 d10 d56 d2 d64 d380" data-node-id="2108:7039" data-name="Field label">
            <p className="d65 d110 d198 d69 d2 d64 d199 d300 d380" data-node-id="2108:7040">
              <span className="d201">{`Are you currently looking for internships or jobs? `}</span>
              <span className="d201 d202">*</span>
            </p>
          </div>
          <p className="d65 d203 d204 d69 d2 d64 d205 d206 d380" data-node-id="2108:7042">
            This lets sponsors know your search status.
          </p>
          <div className="d53 d10 d381 d56 d371 d2 d64 d380" data-node-id="2108:7043" data-name="Radio options">
            <div className="d53 d10 d54 d56 d2 d64 d382" data-node-id="2108:7044" data-name="Options 1">
              <Choice className="d207 d327 d328 d78 d53 d10 d329 d12 d330 d2 d331 d64 d382" data-node-id="2108:7045" data-name="Yes" fieldKey="2108:7038" value="Yes" type="radio" iconClassName="d2 d64 d374" icon={<><img alt="" className="d4 d31 d23 d32 d3" src={imgRadioUnselected}/></>}><p className="d65 d110 d214 d69 d2 d64 d199 d300 d383" data-node-id="2108:7047">
                  Yes
                </p></Choice>
            </div>
            <div className="d53 d10 d54 d56 d2 d64 d382" data-node-id="2108:7048" data-name="Options 2">
              <Choice className="d207 d327 d328 d78 d53 d10 d329 d12 d330 d2 d331 d64 d382" data-node-id="2108:7049" data-name="No" fieldKey="2108:7038" value="No" type="radio" iconClassName="d2 d64 d374" icon={<><img alt="" className="d4 d31 d23 d32 d3" src={imgRadioUnselected}/></>}><p className="d65 d110 d214 d69 d2 d64 d199 d300 d383" data-node-id="2108:7051">
                  No
                </p></Choice>
            </div>
          </div>
        </div>
      </div>
      <div className="d4 d311 d335 d313 d384" data-node-id="2108:7052" data-name="Cut-out title tab">
        <img alt="" className="d4 d31 d23 d32 d3" src={imgCutOutTitleTab}/>
      </div>
      <p className="d65 d4 d66 d377 d337 d69 d86 d112 d317 d74" data-node-id="2108:7054">{`HACKATHONS & JOB SEARCH`}</p>
    </div>);
}
