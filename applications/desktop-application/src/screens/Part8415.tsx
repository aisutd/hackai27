import { Choice } from '../controls';
const imgCutPaperInkSilhouette = "./assets/9d9821a3-184d-4f19-8534-b0546ed8c9aa.svg";
const imgRadioUnselected = "./assets/5d2fb12c-295d-4396-95b6-f6e501780734.svg";
const imgCutOutTitleTab = "./assets/0341a984-aa7a-4af6-9838-097340db5c3f.svg";
export default function YourCrewKit() {
    return (<div className="d2 d3" data-node-id="2108:8415" data-name="YOUR CREW & KIT">
      <div className="d4 d434 d290 d291 d435" data-node-id="2108:8416" data-name="Cut paper / ink silhouette">
        <div className="d4 d436">
          <img alt="" className="d31 d32 d3" src={imgCutPaperInkSilhouette}/>
        </div>
      </div>
      <div className="d4 d53 d10 d437 d56 d438 d439 d440" data-node-id="2108:8422" data-name="Team and shirt size">
        <div className="d53 d10 d54 d441 d56 d2 d64 d442" data-node-id="2108:8423" data-name="Teams">
          <div className="d53 d10 d56 d2 d64 d442" data-node-id="2108:8424" data-name="Field label">
            <p className="d65 d110 d198 d69 d2 d64 d199 d443 d442" data-node-id="2108:8425">
              <span className="d444">{`Teams `}</span>
              <span className="d444 d202">*</span>
            </p>
          </div>
          <p className="d65 d110 d445 d69 d2 d64 d199 d446 d442" data-node-id="2108:8427">
            Teams can have up to 4 people. Team matching is available before HackAI.
          </p>
          <div className="d53 d10 d56 d447 d2 d64 d442" data-node-id="2108:8428" data-name="Radio options">
            <div className="d53 d10 d54 d448 d56 d2 d64 d449" data-node-id="2108:8429" data-name="Options 1">
              <Choice className="d207 d327 d328 d78 d53 d10 d329 d12 d330 d2 d331 d64 d449" data-node-id="2108:8430" data-name="I have a team" fieldKey="2108:8423" value="I have a team" type="radio" iconClassName="d2 d64 d450" icon={<><img alt="" className="d4 d31 d23 d32 d3" src={imgRadioUnselected}/></>}><p className="d65 d110 d451 d69 d2 d64 d199 d452 d453" data-node-id="2108:8432">
                  I have a team
                </p></Choice>
              <Choice className="d207 d327 d328 d78 d53 d10 d329 d12 d330 d2 d331 d64 d449" data-node-id="2108:8433" data-name="I need a team" fieldKey="2108:8423" value="I need a team" type="radio" iconClassName="d2 d64 d450" icon={<><img alt="" className="d4 d31 d23 d32 d3" src={imgRadioUnselected}/></>}><p className="d65 d110 d451 d69 d2 d64 d199 d452 d453" data-node-id="2108:8435">
                  I need a team
                </p></Choice>
              <Choice className="d207 d327 d328 d78 d53 d10 d329 d12 d330 d2 d331 d64 d449" data-node-id="2108:8436" data-name="I am going solo" fieldKey="2108:8423" value="I am going solo" type="radio" iconClassName="d2 d64 d450" icon={<><img alt="" className="d4 d31 d23 d32 d3" src={imgRadioUnselected}/></>}><p className="d65 d110 d451 d69 d2 d64 d199 d452 d453" data-node-id="2108:8438">
                  I am going solo
                </p></Choice>
            </div>
          </div>
        </div>
        <div className="d53 d10 d54 d441 d56 d2 d64 d442" data-node-id="2108:8439" data-name="T-shirt size">
          <div className="d53 d10 d56 d2 d64 d442" data-node-id="2108:8440" data-name="Field label">
            <p className="d65 d110 d198 d69 d2 d64 d199 d443 d442" data-node-id="2108:8441">
              <span className="d444">{`T-shirt size `}</span>
              <span className="d444 d202">*</span>
            </p>
          </div>
          <p className="d65 d203 d445 d69 d2 d64 d205 d446 d442" data-node-id="2108:8443">
            T-shirts run small.
          </p>
          <div className="d53 d10 d454 d56 d447 d2 d64 d442" data-node-id="2108:8444" data-name="Radio options">
            <div className="d53 d10 d54 d448 d56 d2 d64 d455" data-node-id="2108:8445" data-name="Options 1">
              <Choice className="d207 d327 d328 d78 d53 d10 d329 d12 d330 d2 d331 d64 d455" data-node-id="2108:8446" data-name="S" fieldKey="2108:8439" value="S" type="radio" iconClassName="d2 d64 d450" icon={<><img alt="" className="d4 d31 d23 d32 d3" src={imgRadioUnselected}/></>}><p className="d65 d110 d451 d69 d2 d64 d199 d456 d457" data-node-id="2108:8448">
                  S
                </p></Choice>
              <Choice className="d207 d327 d328 d78 d53 d10 d329 d12 d330 d2 d331 d64 d455" data-node-id="2108:8449" data-name="M" fieldKey="2108:8439" value="M" type="radio" iconClassName="d2 d64 d450" icon={<><img alt="" className="d4 d31 d23 d32 d3" src={imgRadioUnselected}/></>}><p className="d65 d110 d451 d69 d2 d64 d199 d456 d457" data-node-id="2108:8451">
                  M
                </p></Choice>
              <Choice className="d207 d327 d328 d78 d53 d10 d329 d12 d330 d2 d331 d64 d455" data-node-id="2108:8452" data-name="L" fieldKey="2108:8439" value="L" type="radio" iconClassName="d2 d64 d450" icon={<><img alt="" className="d4 d31 d23 d32 d3" src={imgRadioUnselected}/></>}><p className="d65 d110 d451 d69 d2 d64 d199 d456 d457" data-node-id="2108:8454">
                  L
                </p></Choice>
            </div>
            <div className="d53 d10 d54 d448 d56 d2 d64 d455" data-node-id="2108:8455" data-name="Options 2">
              <Choice className="d207 d327 d328 d78 d53 d10 d329 d12 d330 d2 d331 d64 d455" data-node-id="2108:8456" data-name="XL" fieldKey="2108:8439" value="XL" type="radio" iconClassName="d2 d64 d450" icon={<><img alt="" className="d4 d31 d23 d32 d3" src={imgRadioUnselected}/></>}><p className="d65 d110 d451 d69 d2 d64 d199 d456 d457" data-node-id="2108:8458">
                  XL
                </p></Choice>
              <Choice className="d207 d327 d328 d78 d53 d10 d329 d12 d330 d2 d331 d64 d455" data-node-id="2108:8459" data-name="2XL" fieldKey="2108:8439" value="2XL" type="radio" iconClassName="d2 d64 d450" icon={<><img alt="" className="d4 d31 d23 d32 d3" src={imgRadioUnselected}/></>}><p className="d65 d110 d451 d69 d2 d64 d199 d456 d457" data-node-id="2108:8461">
                  2XL
                </p></Choice>
            </div>
          </div>
        </div>
      </div>
      <div className="d4 d250 d251 d458 d78 d53 d459 d10 d460 d12 d438 d461 d462 d440" data-node-id="2108:8462" data-name="Team formation callout">
        <div className="d75 d251 d458 d78 d53 d10 d463 d12 d13 d2 d64 d464" data-node-id="2108:8463" data-name="Team tag">
          <p className="d65 d84 d465 d69 d2 d64 d259 d466 d74" data-node-id="2108:8464">
            TEAMS
          </p>
        </div>
        <div className="d65 d53 d10 d54 d467 d56 d69 d2 d64 d468" data-node-id="2108:8465" data-name="Team formation guidance">
          <p className="d110 d469 d2 d64 d199 d443 d74" data-node-id="2108:8466">
            Applying solo is welcome.
          </p>
          <p className="d203 d451 d2 d64 d205 d452 d470" data-node-id="2108:8467">
            You can create or join your team after you submit your application.
          </p>
        </div>
      </div>
      <div className="d4 d311 d312 d313 d471" data-node-id="2108:8470" data-name="Cut-out title tab">
        <img alt="" className="d4 d31 d23 d32 d3" src={imgCutOutTitleTab}/>
      </div>
      <p className="d65 d4 d66 d258 d315 d69 d86 d472 d317 d74" data-node-id="2108:8472">{`YOUR CREW & KIT`}</p>
    </div>);
}
