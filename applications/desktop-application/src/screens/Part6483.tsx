import { TextField } from '../controls';
const imgCutPaperInkSilhouette = "./assets/07a8c952-05bd-4614-9594-484391ab78da.svg";
const imgCutOutTitleTab = "./assets/b5bd08f9-2680-4bf1-a2b5-9db65eb20af7.svg";
export default function IdentityCheck() {
    return (<div className="d2 d3" data-node-id="2108:6483" data-name="IDENTITY CHECK">
      <div className="d4 d289 d290 d291 d292" data-node-id="2108:6484" data-name="Cut paper / ink silhouette">
        <div className="d4 d293">
          <img alt="" className="d31 d32 d3" src={imgCutPaperInkSilhouette}/>
        </div>
      </div>
      <div className="d4 d53 d10 d294 d56 d295 d296 d297" data-node-id="2108:6490" data-name="Name">
        <div className="d53 d10 d54 d298 d56 d2 d64 d299" data-node-id="2108:6491" data-name="First name">
          <div className="d53 d10 d56 d2 d64 d299" data-node-id="2108:6492" data-name="Field label">
            <p className="d65 d110 d198 d69 d2 d64 d199 d300 d299" data-node-id="2108:6493">
              <span className="d301">{`First name `}</span>
              <span className="d301 d202">*</span>
            </p>
          </div>
          <TextField className="d207 d208 d209 d78 d53 d210 d10 d302 d12 d303 d2 d213 d64 d299" data-node-id="2108:6495" data-name="Text input" fieldKey="2108:6491" label="First name" kind="input" placeholder="Enter your first name" controlClassName="d65 d203 d304 d69 d2 d64 d205 d305 d306"/>
        </div>
        <div className="d53 d10 d54 d298 d56 d2 d64 d299" data-node-id="2108:6497" data-name="Last name">
          <div className="d53 d10 d56 d2 d64 d299" data-node-id="2108:6498" data-name="Field label">
            <p className="d65 d110 d198 d69 d2 d64 d199 d300 d299" data-node-id="2108:6499">
              <span className="d301">{`Last name `}</span>
              <span className="d301 d202">*</span>
            </p>
          </div>
          <TextField className="d207 d208 d209 d78 d53 d210 d10 d302 d12 d303 d2 d213 d64 d299" data-node-id="2108:6501" data-name="Text input" fieldKey="2108:6497" label="Last name" kind="input" placeholder="Enter your last name" controlClassName="d65 d203 d304 d69 d2 d64 d205 d305 d306"/>
        </div>
      </div>
      <div className="d4 d53 d10 d294 d56 d295 d307 d297" data-node-id="2108:6503" data-name="Email">
        <div className="d53 d10 d54 d298 d56 d2 d64 d299" data-node-id="2108:6504" data-name="Personal email">
          <div className="d53 d10 d56 d2 d64 d299" data-node-id="2108:6505" data-name="Field label">
            <p className="d65 d110 d198 d69 d2 d64 d199 d300 d299" data-node-id="2108:6506">
              <span className="d301">{`Personal email `}</span>
              <span className="d301 d202">*</span>
            </p>
          </div>
          <p className="d65 d203 d308 d69 d2 d64 d205 d309 d299" data-node-id="2108:6508">
            Use an address you check regularly.
          </p>
          <TextField className="d207 d208 d209 d78 d53 d210 d10 d302 d12 d303 d2 d213 d64 d299" data-node-id="2108:6509" data-name="Text input" fieldKey="2108:6504" label="Personal email" kind="input" placeholder="you@example.com" controlClassName="d65 d110 d304 d69 d2 d64 d199 d305 d306"/>
        </div>
        <div className="d53 d10 d54 d298 d56 d2 d64 d299" data-node-id="2108:6511" data-name="NetID">
          <div className="d65 d53 d10 d298 d56 d69 d2 d64 d299 d74" data-node-id="2108:6512" data-name="Field label">
            <p className="d110 d301 d2 d64 d199 d300" data-node-id="2108:6513">
              NetID
            </p>
            <p className="d203 d304 d2 d64 d205 d309" data-node-id="2108:6514">
              (optional)
            </p>
          </div>
          <p className="d65 d110 d308 d69 d2 d64 d199 d309 d299" data-node-id="2108:6515">
            UTD Students only
          </p>
          <TextField className="d207 d208 d209 d78 d53 d210 d10 d302 d12 d303 d2 d213 d64 d299" data-node-id="2108:6516" data-name="Text input" fieldKey="2108:6511" label="NetID" kind="input" placeholder="e.g. abc123456" controlClassName="d65 d110 d304 d69 d2 d64 d199 d305 d306"/>
        </div>
      </div>
      <div className="d4 d53 d10 d294 d56 d295 d310 d297" data-node-id="2108:6518" data-name="Student affiliation">
        <div className="d53 d10 d54 d298 d56 d2 d64 d299" data-node-id="2108:6519" data-name="UTD email">
          <div className="d65 d53 d10 d298 d56 d69 d2 d64 d299 d74" data-node-id="2108:6520" data-name="Field label">
            <p className="d110 d301 d2 d64 d199 d300" data-node-id="2108:6521">
              UTD email
            </p>
            <p className="d203 d304 d2 d64 d205 d309" data-node-id="2108:6522">
              (optional)
            </p>
          </div>
          <p className="d65 d203 d308 d69 d2 d64 d205 d309 d299" data-node-id="2108:6523">
            If applicable.
          </p>
          <TextField className="d207 d208 d209 d78 d53 d210 d10 d302 d12 d303 d2 d213 d64 d299" data-node-id="2108:6524" data-name="Text input" fieldKey="2108:6519" label="UTD email" kind="input" placeholder="you@utdallas.edu" controlClassName="d65 d110 d304 d69 d2 d64 d199 d305 d306"/>
        </div>
        <div className="d53 d10 d54 d298 d56 d2 d64 d299" data-node-id="2108:6526" data-name="Your school">
          <div className="d53 d10 d56 d2 d64 d299" data-node-id="2108:6527" data-name="Field label">
            <p className="d65 d110 d301 d69 d2 d64 d199 d300 d74" data-node-id="2108:6528">
              Your school
            </p>
          </div>
          <p className="d65 d203 d308 d69 d2 d64 d205 d309 d299" data-node-id="2108:6529">
            Enter your university or College
          </p>
          <TextField className="d207 d208 d209 d78 d53 d210 d10 d302 d12 d303 d2 d213 d64 d299" data-node-id="2108:6530" data-name="Text input" fieldKey="2108:6526" label="Your school" kind="input" placeholder="Enter your university or school" controlClassName="d65 d203 d304 d69 d2 d64 d205 d305 d306"/>
        </div>
      </div>
      <div className="d4 d311 d312 d313 d314" data-node-id="2108:6534" data-name="Cut-out title tab">
        <img alt="" className="d4 d31 d23 d32 d3" src={imgCutOutTitleTab}/>
      </div>
      <p className="d65 d4 d66 d258 d315 d69 d86 d316 d317 d74" data-node-id="2108:6536">
        IDENTITY CHECK
      </p>
    </div>);
}
