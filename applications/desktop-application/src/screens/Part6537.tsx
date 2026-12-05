import { TextField, Choice } from '../controls';
const imgCutPaperInkSilhouette = "./assets/d30fb705-df9a-4f43-aa16-48d8da658571.svg";
const imgRadioUnselected = "./assets/7c868600-ae4f-486e-824c-66c6f8a85529.svg";
const imgCutOutTitleTab = "./assets/8e01cb60-db76-4a9b-87b4-448ad220d857.svg";
export default function YourCornerOfTheMultiverse() {
    return (<div className="d2 d3" data-node-id="2108:6537" data-name="YOUR CORNER OF THE MULTIVERSE">
      <div className="d4 d318 d290 d291 d292" data-node-id="2108:6538" data-name="Cut paper / ink silhouette">
        <img alt="" className="d4 d31 d23 d32 d3" src={imgCutPaperInkSilhouette}/>
      </div>
      <div className="d4 d53 d10 d294 d56 d295 d296 d297" data-node-id="2108:6544" data-name="Discord and links">
        <div className="d53 d10 d54 d298 d56 d2 d64 d299" data-node-id="2108:6545" data-name="Major">
          <div className="d53 d10 d56 d2 d64 d299" data-node-id="2108:6546" data-name="Field label">
            <p className="d65 d110 d198 d69 d2 d64 d199 d300 d299" data-node-id="2108:6547">
              <span className="d301">{`Major `}</span>
              <span className="d301 d202">*</span>
            </p>
          </div>
          <p className="d65 d203 d308 d69 d2 d64 d205 d309 d299" data-node-id="2108:6549">
            If your major isn’t listed, select Other.
          </p>
          <TextField className="d65 d207 d208 d209 d78 d53 d210 d10 d110 d302 d12 d319 d304 d303 d2 d213 d64 d199 d320 d299" data-node-id="2108:6550" data-name="Select menu" fieldKey="2108:6545" label="Major" kind="select" placeholder="Select your primary major" controlClassName="d69 d2 d64 d321"/>
        </div>
        <div className="d53 d10 d54 d298 d56 d2 d64 d299" data-node-id="2108:6553" data-name="Academic year">
          <div className="d53 d10 d56 d2 d64 d299" data-node-id="2108:6554" data-name="Field label">
            <p className="d65 d110 d198 d69 d2 d64 d199 d300 d299" data-node-id="2108:6555">
              <span className="d301">{`Academic year `}</span>
              <span className="d301 d202">*</span>
            </p>
          </div>
          <div className="d53 d10 d323 d56 d324 d2 d64 d299" data-node-id="2108:6557" data-name="Radio options">
            <div className="d53 d10 d54 d325 d56 d2 d64 d326" data-node-id="2108:6558" data-name="Options 1">
              <Choice className="d207 d327 d328 d78 d53 d10 d329 d12 d330 d2 d331 d64 d326" data-node-id="2108:6559" data-name="Freshman" fieldKey="2108:6553" value="Freshman" type="radio" iconClassName="d2 d64 d332" icon={<><img alt="" className="d4 d31 d23 d32 d3" src={imgRadioUnselected}/></>}><p className="d65 d110 d304 d69 d2 d64 d199 d320 d333" data-node-id="2108:6561">
                  Freshman
                </p></Choice>
              <Choice className="d207 d327 d328 d78 d53 d10 d329 d12 d330 d2 d331 d64 d326" data-node-id="2108:6562" data-name="Sophomore" fieldKey="2108:6553" value="Sophomore" type="radio" iconClassName="d2 d64 d332" icon={<><img alt="" className="d4 d31 d23 d32 d3" src={imgRadioUnselected}/></>}><p className="d65 d110 d304 d69 d2 d64 d199 d320 d333" data-node-id="2108:6564">
                  Sophomore
                </p></Choice>
              <Choice className="d207 d327 d328 d78 d53 d10 d329 d12 d330 d2 d331 d64 d326" data-node-id="2108:6565" data-name="Junior" fieldKey="2108:6553" value="Junior" type="radio" iconClassName="d2 d64 d332" icon={<><img alt="" className="d4 d31 d23 d32 d3" src={imgRadioUnselected}/></>}><p className="d65 d110 d304 d69 d2 d64 d199 d320 d333" data-node-id="2108:6567">
                  Junior
                </p></Choice>
            </div>
            <div className="d53 d10 d54 d325 d56 d2 d64 d326" data-node-id="2108:6568" data-name="Options 2">
              <Choice className="d207 d327 d328 d78 d53 d10 d329 d12 d330 d2 d331 d64 d326" data-node-id="2108:6569" data-name="Senior" fieldKey="2108:6553" value="Senior" type="radio" iconClassName="d2 d64 d332" icon={<><img alt="" className="d4 d31 d23 d32 d3" src={imgRadioUnselected}/></>}><p className="d65 d110 d304 d69 d2 d64 d199 d320 d333" data-node-id="2108:6571">
                  Senior
                </p></Choice>
              <Choice className="d207 d327 d328 d78 d53 d10 d329 d12 d330 d2 d331 d64 d326" data-node-id="2108:6572" data-name="Graduate" fieldKey="2108:6553" value="Graduate" type="radio" iconClassName="d2 d64 d332" icon={<><img alt="" className="d4 d31 d23 d32 d3" src={imgRadioUnselected}/></>}><p className="d65 d110 d304 d69 d2 d64 d199 d320 d333" data-node-id="2108:6574">
                  Graduate
                </p></Choice>
            </div>
          </div>
        </div>
      </div>
      <div className="d4 d53 d10 d294 d56 d295 d334 d297" data-node-id="2108:6575" data-name="Academic year and major">
        <div className="d53 d10 d54 d298 d56 d2 d64 d299" data-node-id="2108:6576" data-name="Links">
          <div className="d65 d53 d10 d298 d56 d69 d2 d64 d299 d74" data-node-id="2108:6577" data-name="Field label">
            <p className="d110 d301 d2 d64 d199 d300" data-node-id="2108:6578">
              Links
            </p>
            <p className="d203 d304 d2 d64 d205 d309" data-node-id="2108:6579">
              (optional)
            </p>
          </div>
          <p className="d65 d203 d308 d69 d2 d64 d205 d309 d299" data-node-id="2108:6580">
            GitHub, LinkedIn, a personal website, or similar.
          </p>
          <TextField className="d207 d208 d209 d78 d53 d210 d10 d302 d12 d303 d2 d213 d64 d299" data-node-id="2108:6581" data-name="Text input" fieldKey="2108:6576" label="Links" kind="input" placeholder="https://github.com/your-handle" controlClassName="d65 d110 d304 d69 d2 d64 d199 d305 d306"/>
        </div>
        <div className="d53 d10 d54 d298 d56 d2 d64 d299" data-node-id="2108:6583" data-name="Discord username">
          <div className="d53 d10 d56 d2 d64 d299" data-node-id="2108:6584" data-name="Field label">
            <p className="d65 d110 d198 d69 d2 d64 d199 d300 d299" data-node-id="2108:6585">
              <span className="d301">{`Discord username `}</span>
              <span className="d301 d202">*</span>
            </p>
          </div>
          <p className="d65 d110 d308 d69 d2 d64 d199 d309 d299" data-node-id="2108:6587">
            We’ll use Discord for event communication.
          </p>
          <TextField className="d207 d208 d209 d78 d53 d210 d10 d302 d12 d303 d2 d213 d64 d299" data-node-id="2108:6588" data-name="Text input" fieldKey="2108:6583" label="Discord username" kind="input" placeholder="e.g. something123" controlClassName="d65 d110 d304 d69 d2 d64 d199 d305 d306"/>
        </div>
      </div>
      <div className="d4 d311 d335 d313 d336" data-node-id="2108:6592" data-name="Cut-out title tab">
        <img alt="" className="d4 d31 d23 d32 d3" src={imgCutOutTitleTab}/>
      </div>
      <p className="d65 d4 d66 d258 d337 d69 d338 d339 d317 d74" data-node-id="2108:6594">
        YOUR CORNER OF THE MULTIVERSE
      </p>
    </div>);
}
