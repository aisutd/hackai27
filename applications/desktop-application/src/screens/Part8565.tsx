import { TextField, Choice, PolicyLink } from '../controls';
const imgCutPaperInkSilhouette = "./assets/3914003b-9c5e-4047-a125-4a4f4aa337e1.svg";
const imgCutOutTitleTab = "./assets/62a1b2bf-911f-47e3-a92a-aa01dc084304.svg";
export default function LastDetails() {
    return (<div className="d2 d3" data-node-id="2108:8565" data-name="LAST DETAILS">
      <div className="d4 d480 d290 d291 d435" data-node-id="2108:8566" data-name="Cut paper / ink silhouette">
        <img alt="" className="d4 d31 d23 d32 d3" src={imgCutPaperInkSilhouette}/>
      </div>
      <div className="d4 d53 d10 d54 d441 d56 d438 d439 d440" data-node-id="2108:8572" data-name="Are there any topics you would like to see covered in a HackAI workshop?">
        <div className="d65 d53 d10 d441 d56 d69 d2 d64 d440 d74" data-node-id="2108:8573" data-name="Field label">
          <p className="d110 d444 d2 d64 d199 d443" data-node-id="2108:8574">
            Are there any topics you would like to see covered in a HackAI workshop?
          </p>
          <p className="d203 d451 d2 d64 d205 d446" data-node-id="2108:8575">
            (optional)
          </p>
        </div>
        <TextField className="d207 d208 d209 d78 d53 d210 d10 d481 d12 d482 d2 d213 d64 d440" data-node-id="2108:8576" data-name="Text input" fieldKey="2108:8572" label="Are there any topics you would like to see covered in a HackAI workshop?" kind="input" placeholder="Suggest a workshop topic" controlClassName="d65 d110 d451 d69 d2 d64 d199 d456 d483"/>
      </div>
      <div className="d4 d53 d10 d54 d441 d56 d438 d484 d440" data-node-id="2108:8578" data-name="Anything else?">
        <div className="d65 d53 d10 d441 d56 d69 d2 d64 d440 d74" data-node-id="2108:8579" data-name="Field label">
          <p className="d110 d444 d2 d64 d199 d443" data-node-id="2108:8580">
            Anything else?
          </p>
          <p className="d203 d451 d2 d64 d205 d446" data-node-id="2108:8581">
            (optional)
          </p>
        </div>
        <TextField className="d207 d208 d209 d78 d53 d210 d10 d485 d56 d482 d2 d213 d64 d440" data-node-id="2108:8582" data-name="Long answer" fieldKey="2108:8578" label="Anything else?" kind="textarea" placeholder="Tell us anything else you’d like us to know." controlClassName="d65 d110 d451 d69 d2 d64 d199 d452 d483"/>
      </div>
      <div className="d4 d53 d10 d54 d441 d56 d438 d486 d440" data-node-id="2108:8584" data-name="Code of Conduct and Terms & Conditions">
        <div className="d53 d10 d56 d2 d64 d440" data-node-id="2108:8585" data-name="Field label">
          <p className="d65 d110 d198 d69 d2 d64 d199 d443 d440" data-node-id="2108:8586">
            <span className="d444">{`Code of Conduct and Terms & Conditions `}</span>
            <span className="d444 d202">*</span>
          </p>
        </div>
        <div className="d65 d53 d10 d110 d487 d56 d198 d69 d2 d64 d199 d452 d440 d74" data-node-id="2108:8588" data-name="Policy links">
          <PolicyLink className="d31 d2 d64" data-node-id="2108:8589" title="Code of Conduct"><p className="d488 d115 d489 d490 d451 d491">Code of Conduct</p></PolicyLink>
          <PolicyLink className="d31 d2 d64" data-node-id="2108:8590" title="Terms & Conditions"><p className="d488 d115 d489 d490 d451 d491">{`Terms & Conditions`}</p></PolicyLink>
        </div>
        <Choice className="d207 d327 d328 d78 d53 d10 d329 d12 d330 d2 d331 d64 d440" data-node-id="2108:8591" data-name="Required acknowledgment" fieldKey="2108:8584" value="I have read and understood the Code of Conduct and Terms & Conditions, and agree to follow them." type="checkbox" iconClassName="d100 d251 d475 d78 d2 d476 d64 d492" icon={<></>}><p className="d65 d110 d451 d69 d2 d64 d199 d456 d493" data-node-id="2108:8593">{`I have read and understood the Code of Conduct and Terms & Conditions, and agree to follow them.`}</p></Choice>
      </div>
      <div className="d4 d311 d312 d313 d494" data-node-id="2108:8596" data-name="Cut-out title tab">
        <img alt="" className="d4 d31 d23 d32 d3" src={imgCutOutTitleTab}/>
      </div>
      <p className="d65 d4 d66 d258 d315 d69 d472 d339 d317 d74" data-node-id="2108:8598">
        LAST DETAILS
      </p>
    </div>);
}
