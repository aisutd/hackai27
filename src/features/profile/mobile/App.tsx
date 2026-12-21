"use client";

import { useEffect, useRef, useState } from 'react';
import { useProfileTitleMotion } from '../useProfileTitleMotion';
import { useProfileUser } from '../useProfileUser';
import { SignedInAs } from '../SignedInAs';
const imgQrEventCheckInPass = "/assets/profile/mobile/7763a700-5312-4f0a-9d9b-e1843207f00b.png";
const imgQrEventCheckInPass1 = "/assets/profile/mobile/df203512-b541-48d4-b46a-1a965b48ba08.png";
const imgGroup = "/assets/profile/mobile/4ddfc605-25e2-4cb7-9111-ac740729fd49.svg";
const imgDemoQrDemoHackai = "/assets/profile/mobile/cd67c807-0c77-4fe3-b2b1-80e493639c5e.svg";
const imgTicketPerforation = "/assets/profile/mobile/f7418bfb-6274-4ad3-94d8-7d255a75ebbc.svg";
const imgSpeechBubblePaperTail = "/assets/profile/mobile/334e0b37-fe50-46c4-9fd6-baba208e3bb9.svg";
const imgSpeechBubblePaperTail1 = "/assets/profile/mobile/bf978c16-f1ee-4034-bacd-82de747116e4.svg";
const imgSpeechBubblePaperTail2 = "/assets/profile/mobile/82625d65-612e-49f5-99ce-7f48ef2beda2.svg";
const imgGroup1 = "/assets/profile/mobile/26a98fa9-5136-4a34-b53b-e12bf5be568d.svg";
const imgLine = "/assets/profile/mobile/369657a4-ebd5-45de-8e16-88333456cda6.svg";
const imgLine1 = "/assets/profile/mobile/c394e7de-0ab7-4fa8-823d-fd61afa38cc6.svg";

type ProfileReadOnlyFieldProps = {
  className?: string;
  label?: string;
  value?: string;
};

function ProfileReadOnlyField({ className, label = "Label", value = "Value" }: ProfileReadOnlyFieldProps) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[5px] items-start relative w-[300px]"} data-node-id="2163:4188" data-name="Profile / read-only field">
      <p className="[word-break:break-word] design-font-0 leading-[normal] not-italic relative shrink-0 text-[#5a5069] text-[15px] w-full" data-node-id="2163:4189">
        {label}
      </p>
      <div className="bg-white border border-[#b5a6c7] border-solid content-stretch flex flex-col h-[52px] items-start overflow-clip p-[12px] relative rounded-[3px] shrink-0 w-full" data-node-id="2168:4344" data-name="Read-only text box">
        <p className="[word-break:break-word] design-font-1 leading-[normal] not-italic relative shrink-0 text-[#81768d] text-[18px] w-full" data-node-id="2163:4190">
          {value}
        </p>
      </div>
    </div>
  );
}

function ProfileSubmittedResponseArea({ className }: { className?: string }) {
  return (
    <div className={className || "bg-white border border-[#9f93af] border-solid content-stretch flex flex-col h-[140px] items-start p-[16px] relative w-[336px]"} data-node-id="2168:4345" data-name="Profile / submitted response area">
      <p className="[word-break:break-word] design-font-1 leading-[normal] not-italic relative shrink-0 text-[#81768d] text-[18px] w-full" data-node-id="2168:4346">
        Your submitted response
      </p>
    </div>
  );
}

function ProfileDesign() {
  const profile = useProfileUser();
  return (
    <div className="bg-[#0b0812] relative size-full" data-node-id="2163:4528" data-name="Profile / New landing style / Mobile">
      <div className="space-background" aria-hidden="true" />
      <div className="absolute content-stretch flex flex-col gap-[28px] items-start left-[24px] overflow-clip top-[24px] w-[382px]" data-node-id="2163:4616" data-name="Profile content">

        <div className="content-stretch flex flex-col gap-[14px] items-start overflow-clip relative shrink-0 w-[382px]" data-node-id="2163:4620" data-name="Page introduction">
          <p className="[word-break:break-word] design-font-3 leading-[normal] not-italic relative shrink-0 text-[#f5cf1f] text-[10px] w-[382px]" data-node-id="2163:4621">
            ISSUE 01 / YOUR HACKAI IDENTITY
          </p>
          <SignedInAs email={profile.email} />
          <div data-profile-title="cutout" role="heading" aria-level={2} aria-label="YOUR PROFILE" className="content-stretch flex gap-[4px] items-center overflow-clip py-[5px] relative shrink-0" data-node-id="2163:4622" data-name="Cutout heading / YOUR PROFILE">
            <div className="flex h-[37.494px] items-center justify-center relative shrink-0 w-[25.627px]" data-node-id="2163:4623">
              <div className="flex-none rotate-3">
                <div className="bg-[#f8f1dc] content-stretch flex flex-col h-[36.3px] items-center justify-center overflow-clip relative w-[23.76px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-4 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[33px] whitespace-nowrap" data-node-id="2163:4624">
                    Y
                  </p>
                </div>
              </div>
            </div>
            <div className="flex h-[37.107px] items-center justify-center relative shrink-0 w-[25.012px]" data-node-id="2163:4625">
              <div className="-rotate-2 flex-none">
                <div className="bg-[#f5cf1f] content-stretch flex flex-col h-[36.3px] items-center justify-center overflow-clip relative w-[23.76px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-5 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[33px] whitespace-nowrap" data-node-id="2163:4626">
                    O
                  </p>
                </div>
              </div>
            </div>
            <div className="flex h-[37.107px] items-center justify-center relative shrink-0 w-[25.012px]" data-node-id="2163:4627">
              <div className="flex-none rotate-2">
                <div className="bg-[#9e2716] content-stretch flex flex-col h-[36.3px] items-center justify-center overflow-clip relative w-[23.76px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-2 leading-[normal] not-italic relative shrink-0 text-[33px] text-white whitespace-nowrap" data-node-id="2163:4628">
                    U
                  </p>
                </div>
              </div>
            </div>
            <div className="flex h-[37.494px] items-center justify-center relative shrink-0 w-[25.627px]" data-node-id="2163:4629">
              <div className="-rotate-3 flex-none">
                <div className="bg-[#1f6fff] content-stretch flex flex-col h-[36.3px] items-center justify-center overflow-clip relative w-[23.76px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-6 leading-[normal] not-italic relative shrink-0 text-[33px] text-white whitespace-nowrap" data-node-id="2163:4630">
                    R
                  </p>
                </div>
              </div>
            </div>
            <div className="h-[4px] relative shrink-0 w-[9.9px]" data-node-id="2163:4631" data-name="Rectangle" />
            <div className="flex h-[37.494px] items-center justify-center relative shrink-0 w-[25.627px]" data-node-id="2163:4632">
              <div className="flex-none rotate-3">
                <div className="bg-[#f8f1dc] content-stretch flex flex-col h-[36.3px] items-center justify-center overflow-clip relative w-[23.76px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-4 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[33px] whitespace-nowrap" data-node-id="2163:4633">
                    P
                  </p>
                </div>
              </div>
            </div>
            <div className="flex h-[37.107px] items-center justify-center relative shrink-0 w-[25.012px]" data-node-id="2163:4634">
              <div className="-rotate-2 flex-none">
                <div className="bg-[#f5cf1f] content-stretch flex flex-col h-[36.3px] items-center justify-center overflow-clip relative w-[23.76px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-5 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[33px] whitespace-nowrap" data-node-id="2163:4635">
                    R
                  </p>
                </div>
              </div>
            </div>
            <div className="flex h-[37.107px] items-center justify-center relative shrink-0 w-[25.012px]" data-node-id="2163:4636">
              <div className="flex-none rotate-2">
                <div className="bg-[#9e2716] content-stretch flex flex-col h-[36.3px] items-center justify-center overflow-clip relative w-[23.76px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-2 leading-[normal] not-italic relative shrink-0 text-[33px] text-white whitespace-nowrap" data-node-id="2163:4637">
                    O
                  </p>
                </div>
              </div>
            </div>
            <div className="flex h-[37.494px] items-center justify-center relative shrink-0 w-[25.627px]" data-node-id="2163:4638">
              <div className="-rotate-3 flex-none">
                <div className="bg-[#1f6fff] content-stretch flex flex-col h-[36.3px] items-center justify-center overflow-clip relative w-[23.76px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-6 leading-[normal] not-italic relative shrink-0 text-[33px] text-white whitespace-nowrap" data-node-id="2163:4639">
                    F
                  </p>
                </div>
              </div>
            </div>
            <div className="flex h-[37.494px] items-center justify-center relative shrink-0 w-[25.627px]" data-node-id="2163:4640">
              <div className="flex-none rotate-3">
                <div className="bg-[#f8f1dc] content-stretch flex flex-col h-[36.3px] items-center justify-center overflow-clip relative w-[23.76px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-4 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[33px] whitespace-nowrap" data-node-id="2163:4641">
                    I
                  </p>
                </div>
              </div>
            </div>
            <div className="flex h-[37.107px] items-center justify-center relative shrink-0 w-[25.012px]" data-node-id="2163:4642">
              <div className="-rotate-2 flex-none">
                <div className="bg-[#f5cf1f] content-stretch flex flex-col h-[36.3px] items-center justify-center overflow-clip relative w-[23.76px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-5 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[33px] whitespace-nowrap" data-node-id="2163:4643">
                    L
                  </p>
                </div>
              </div>
            </div>
            <div className="flex h-[37.107px] items-center justify-center relative shrink-0 w-[25.012px]" data-node-id="2163:4644">
              <div className="flex-none rotate-2">
                <div className="bg-[#9e2716] content-stretch flex flex-col h-[36.3px] items-center justify-center overflow-clip relative w-[23.76px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-2 leading-[normal] not-italic relative shrink-0 text-[33px] text-white whitespace-nowrap" data-node-id="2163:4645">
                    E
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[#9e2716] border-3 border-[#0b0812] border-solid content-stretch flex flex-col gap-[22px] items-start overflow-clip p-[24px] relative shadow-[7px_8px_0px_0px_rgba(0,0,0,0.56)] shrink-0 w-[382px]" data-node-id="2163:4646" data-name="Hero / identity">
          <p className="[word-break:break-word] design-font-3 leading-[normal] not-italic relative shrink-0 text-[#f5cf1f] text-[10px] w-[334px]" data-node-id="2163:4647">
            HERO FILE / APPLICATION ACCEPTED
          </p>
          <p className="[word-break:break-word] design-font-2 leading-[normal] not-italic relative shrink-0 text-[64px] text-white w-[334px]" data-node-id="2163:4648">
            NAME
          </p>
          <p className="[word-break:break-word] design-font-0 leading-[normal] not-italic relative shrink-0 text-[#f8f1dc] text-[21px] w-[334px]" data-node-id="2163:4649">
            Major · Academic year
          </p>
          <div className="bg-[#f5cf1f] content-stretch flex flex-col items-start overflow-clip pl-[16px] py-[12px] relative shrink-0 w-[334px]" data-node-id="2163:4651" data-name="Accepted stamp">
            <p className="[word-break:break-word] design-font-2 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[35px] w-[302px]" data-node-id="2163:4652">
              YOU’RE IN!
            </p>
          </div>
          <p className="[word-break:break-word] design-font-7 font-extrabold leading-[normal] relative shrink-0 text-[#f8f1dc] text-[24px] w-[334px]" data-node-id="2163:4653" style={{ fontVariationSettings: '"BNCE" 0, "INFM" 0, "SPAC" 0' }}>
            Your next chapter starts here.
          </p>
          <p className="[word-break:break-word] design-font-1 leading-[normal] not-italic relative shrink-0 text-[#f8f1dc] text-[18px] w-[334px]" data-node-id="2163:4654">
            Your pass, your details, your story. All in one place.
          </p>
        </div>
        <div className="border-3 border-[#0b0812] border-solid content-stretch flex flex-col gap-[22px] items-start overflow-clip p-[24px] relative shadow-[7px_8px_0px_0px_rgba(0,0,0,0.56)] shrink-0 w-[382px]" data-node-id="2163:4655" data-name="QR / event check-in pass">
          <div aria-hidden className="absolute inset-0 pointer-events-none">
            <div className="absolute bg-[#f8f1dc] inset-0" />
            <div className="absolute bg-size-[21.99999988079071px_21.99999988079071px] bg-top-left inset-0 opacity-23" style={{ backgroundImage: `url("${imgQrEventCheckInPass}"), url("${imgQrEventCheckInPass1}")` }} />
          </div>
          <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-[334px]" data-node-id="2163:4656" data-name="Pass heading">
            <div className="bg-[#0b0812] content-stretch flex items-start overflow-clip px-[7px] py-[5px] relative shrink-0 w-[249px]" data-node-id="2169:4359" data-name="Printed caption stamp">
              <p className="[word-break:break-word] design-font-3 leading-[normal] not-italic relative shrink-0 text-[#f5cf1f] text-[10px] w-[235px]" data-node-id="2163:4657">
                ADMIT ONE HERO
              </p>
            </div>
            <p className="[word-break:break-word] design-font-0 leading-[normal] not-italic relative shrink-0 text-[#9e2716] text-[19px] w-[75px]" data-node-id="2163:4658">
              2027
            </p>
          </div>
          <p className="[word-break:break-word] design-font-2 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[31px] w-[334px]" data-node-id="2163:4659">
            YOUR PORTAL PASS
          </p>
          <p className="[word-break:break-word] design-font-1 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[17px] w-[334px]" data-node-id="2163:4660">
            Show this code at event check-in.
          </p>
          <div className="bg-white content-stretch flex flex-col items-center overflow-clip py-[12px] relative shrink-0 w-[334px]" data-node-id="2163:4661" data-name="QR quiet zone">
            <div className="relative shrink-0 size-[208px]" data-node-id="2163:4662" data-name="Demo QR / DEMO-HACKAI">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDemoQrDemoHackai} />
            </div>
          </div>
          <div className="h-0 relative shrink-0 w-[334px]" data-node-id="2163:4665" data-name="Ticket perforation">
            <div className="absolute inset-[-1px_0_0_0]">
              <img alt="" className="block max-w-none size-full" src={imgTicketPerforation} />
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex gap-[12px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#0b0812] w-[334px]" data-node-id="2163:4666" data-name="Pass details">
            <div className="content-stretch flex flex-col gap-[5px] items-start overflow-clip relative shrink-0 w-[161px]" data-node-id="2163:4667" data-name="Event date">
              <p className="design-font-3 relative shrink-0 text-[10px] w-[161px]" data-node-id="2163:4668">
                DATE
              </p>
              <p className="design-font-1 relative shrink-0 text-[20px] w-[161px]" data-node-id="2163:4669">
                FEB 20–21
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[5px] items-start overflow-clip relative shrink-0 w-[161px]" data-node-id="2163:4670" data-name="Event place">
              <p className="design-font-3 relative shrink-0 text-[10px] w-[161px]" data-node-id="2163:4671">
                LOCATION
              </p>
              <p className="design-font-1 relative shrink-0 text-[20px] w-[161px]" data-node-id="2163:4672">
                UT DALLAS
              </p>
            </div>
          </div>
          <p className="[word-break:break-word] design-font-0 leading-[normal] not-italic relative shrink-0 text-[#9e2716] text-[11px] w-[334px]" data-node-id="2163:4673">
            USE FOR CHECKING IN, FOOD, EVENTS, ETC...
          </p>
          <div className="absolute border-[#0b0812] border-[1.5px] border-dashed h-[551px] left-[9px] top-[9px] w-[358px]" data-node-id="2169:4352" data-name="Clip & save / coupon border" />
        </div>
        <div className="bg-[#f8f1dc] border-3 border-[#0b0812] border-solid content-stretch flex flex-col gap-[22px] items-start overflow-clip p-[24px] relative shadow-[7px_8px_0px_0px_#0b0812] shrink-0 w-[382px]" data-node-id="2163:4674" data-name="Personal information">
          <div className="bg-[#0b0812] content-stretch flex items-start overflow-clip px-[7px] py-[5px] relative shrink-0 w-[334px]" data-node-id="2169:4360" data-name="Printed caption stamp">
            <p className="[word-break:break-word] design-font-3 leading-[normal] not-italic relative shrink-0 text-[#f5cf1f] text-[10px] w-[320px]" data-node-id="2163:4675">
              01 / THE PERSON BEHIND THE PASS
            </p>
          </div>
          <p data-profile-title="text" role="heading" aria-level={2} aria-label="PERSONAL INFO" className="[word-break:break-word] design-font-2 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[32px] w-[334px]" data-node-id="2163:4676">
            PERSONAL INFO
          </p>
          <div className="content-stretch flex flex-col gap-[22px] items-start overflow-clip relative shrink-0 w-[334px]" data-node-id="2163:4677" data-name="Read-only fields">
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[334px]" data-node-id="2163:4678" data-name="Field row">
              <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[334px]" label="First name" value={profile.firstName} />
            </div>
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[334px]" data-node-id="2163:4683" data-name="Field row">
              <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[334px]" label="Last name" value={profile.lastName} />
            </div>
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[334px]" data-node-id="2163:4688" data-name="Field row">
              <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[334px]" label="Preferred name" value="Not provided" />
            </div>
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[334px]" data-node-id="2163:4693" data-name="Field row">
              <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[334px]" label="Phone number" value="Not provided" />
            </div>
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[334px]" data-node-id="2163:4698" data-name="Field row">
              <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[334px]" label="Personal email" value={profile.personalEmail} />
            </div>
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[334px]" data-node-id="2163:4703" data-name="Field row">
              <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[334px]" label="UTD email" value={profile.utdEmail} />
            </div>
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[334px]" data-node-id="2163:4708" data-name="Field row">
              <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[334px]" label="UTD NetID" value="Not provided" />
            </div>
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[334px]" data-node-id="2163:4713" data-name="Field row">
              <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[334px]" label="School" value="Not provided" />
            </div>
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[334px]" data-node-id="2163:4718" data-name="Field row">
              <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[334px]" label="Major" value="Not provided" />
            </div>
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[334px]" data-node-id="2163:4723" data-name="Field row">
              <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[334px]" label="Degree" value="Not provided" />
            </div>
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[334px]" data-node-id="2163:4728" data-name="Field row">
              <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[334px]" label="Academic year" value="Not provided" />
            </div>
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[334px]" data-node-id="2163:4733" data-name="Field row">
              <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[334px]" label="Discord" value="Not provided" />
            </div>
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[334px]" data-node-id="2163:4738" data-name="Field row">
              <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[334px]" label="Race" value="Not provided" />
            </div>
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[334px]" data-node-id="2163:4743" data-name="Field row">
              <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[334px]" label="Gender" value="Not provided" />
            </div>
          </div>
          <p className="[word-break:break-word] design-font-1 leading-[normal] not-italic relative shrink-0 text-[#675c73] text-[14px] w-[334px]" data-node-id="2163:4748">
            Details from your submitted application · View only
          </p>
        </div>
        <div className="bg-[#f5cf1f] border-3 border-[#0b0812] border-solid content-stretch flex flex-col gap-[22px] items-start overflow-clip p-[28px] relative shadow-[7px_8px_0px_0px_rgba(0,0,0,0.56)] shrink-0 w-[382px]" data-node-id="2163:4749" data-name="Résumé on file">
          <div className="bg-[#0b0812] content-stretch flex items-start overflow-clip px-[7px] py-[5px] relative shrink-0 w-[326px]" data-node-id="2169:4361" data-name="Printed caption stamp">
            <p className="[word-break:break-word] design-font-3 leading-[normal] not-italic relative shrink-0 text-[#f5cf1f] text-[10px] w-[312px]" data-node-id="2163:4750">
              02 / THE PAPER TRAIL
            </p>
          </div>
          <p data-profile-title="text" role="heading" aria-level={2} aria-label="RÉSUMÉ" className="[word-break:break-word] design-font-2 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[34px] w-[326px]" data-node-id="2163:4751">
            RÉSUMÉ
          </p>
          <div className="[word-break:break-word] content-stretch flex gap-[12px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#0b0812] w-[326px]" data-node-id="2163:4752" data-name="File">
            <p className="design-font-2 relative shrink-0 text-[26px] w-[56px]" data-node-id="2163:4753">
              PDF
            </p>
            <div className="content-stretch flex flex-col gap-[3px] items-start overflow-clip relative shrink-0 w-[258px]" data-node-id="2163:4754" data-name="Document">
              <p className="design-font-0 relative shrink-0 text-[22px] w-[258px]" data-node-id="2163:4755">
                Resume.pdf
              </p>
              <p className="design-font-1 relative shrink-0 text-[15px] w-[258px]" data-node-id="2163:4756">
                Submitted with your application
              </p>
            </div>
          </div>
          <button type="button" className="[word-break:break-word] design-font-0 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[17px] w-[326px]" data-node-id="2163:4757">
            VIEW RÉSUMÉ
          </button>
          <div className="absolute border-[#0b0812] border-[1.5px] border-dashed h-[243px] left-[9px] top-[9px] w-[358px]" data-node-id="2169:4353" data-name="Clip & save / coupon border" />
        </div>
        <div className="bg-[#dacdff] border-3 border-[#0b0812] border-solid content-stretch flex flex-col gap-[22px] items-start overflow-clip p-[28px] relative shadow-[7px_8px_0px_0px_#1f6fff] shrink-0 w-[382px]" data-node-id="2163:4758" data-name="Links">
          <p className="[word-break:break-word] design-font-3 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[10px] w-[326px]" data-node-id="2163:4759">
            03 / ELSEWHERE IN THE MULTIVERSE
          </p>
          <p data-profile-title="text" role="heading" aria-level={2} aria-label="FIND ME HERE" className="[word-break:break-word] design-font-2 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[34px] w-[326px]" data-node-id="2163:4760">
            FIND ME HERE
          </p>
          <div className="content-stretch flex flex-col gap-[22px] items-start overflow-clip relative shrink-0 w-[326px]" data-node-id="2163:4761" data-name="Read-only fields">
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[326px]" data-node-id="2163:4762" data-name="Field row">
              <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[326px]" label="LinkedIn" value="Not provided" />
            </div>
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[326px]" data-node-id="2163:4767" data-name="Field row">
              <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[326px]" label="GitHub" value="Not provided" />
            </div>
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[326px]" data-node-id="2163:4772" data-name="Field row">
              <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[326px]" label="Portfolio" value="Not provided" />
            </div>
          </div>
          <div className="absolute border border-[#0b0812] border-solid h-[425px] left-[6px] opacity-55 top-[6px] w-[364px]" data-node-id="2171:4351" data-name="Printed inset / double ink border" />
        </div>
        <div className="content-stretch flex flex-col gap-[22px] items-start relative shrink-0 w-[382px]" data-node-id="2163:4777" data-name="Submitted application answers">
          <p className="[word-break:break-word] design-font-3 leading-[normal] not-italic relative shrink-0 text-[#f5cf1f] text-[10px] w-[382px]" data-node-id="2163:4778">
            04 / PREVIOUSLY, IN YOUR APPLICATION…
          </p>
          <div data-profile-title="cutout" role="heading" aria-level={2} aria-label="YOUR STORY" className="content-stretch flex gap-[4px] items-center overflow-clip py-[5px] relative shrink-0" data-node-id="2163:4779" data-name="Cutout heading / YOUR STORY">
            <div className="flex h-[32.949px] items-center justify-center relative shrink-0 w-[22.521px]" data-node-id="2163:4780">
              <div className="flex-none rotate-3">
                <div className="bg-[#f8f1dc] content-stretch flex flex-col h-[31.9px] items-center justify-center overflow-clip relative w-[20.88px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-4 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[29px] whitespace-nowrap" data-node-id="2163:4781">
                    Y
                  </p>
                </div>
              </div>
            </div>
            <div className="flex h-[32.609px] items-center justify-center relative shrink-0 w-[21.981px]" data-node-id="2163:4782">
              <div className="-rotate-2 flex-none">
                <div className="bg-[#f5cf1f] content-stretch flex flex-col h-[31.9px] items-center justify-center overflow-clip relative w-[20.88px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-5 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[29px] whitespace-nowrap" data-node-id="2163:4783">
                    O
                  </p>
                </div>
              </div>
            </div>
            <div className="flex h-[32.609px] items-center justify-center relative shrink-0 w-[21.981px]" data-node-id="2163:4784">
              <div className="flex-none rotate-2">
                <div className="bg-[#9e2716] content-stretch flex flex-col h-[31.9px] items-center justify-center overflow-clip relative w-[20.88px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-2 leading-[normal] not-italic relative shrink-0 text-[29px] text-white whitespace-nowrap" data-node-id="2163:4785">
                    U
                  </p>
                </div>
              </div>
            </div>
            <div className="flex h-[32.949px] items-center justify-center relative shrink-0 w-[22.521px]" data-node-id="2163:4786">
              <div className="-rotate-3 flex-none">
                <div className="bg-[#1f6fff] content-stretch flex flex-col h-[31.9px] items-center justify-center overflow-clip relative w-[20.88px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-6 leading-[normal] not-italic relative shrink-0 text-[29px] text-white whitespace-nowrap" data-node-id="2163:4787">
                    R
                  </p>
                </div>
              </div>
            </div>
            <div className="h-[4px] relative shrink-0 w-[8.7px]" data-node-id="2163:4788" data-name="Rectangle" />
            <div className="flex h-[32.949px] items-center justify-center relative shrink-0 w-[22.521px]" data-node-id="2163:4789">
              <div className="flex-none rotate-3">
                <div className="bg-[#f8f1dc] content-stretch flex flex-col h-[31.9px] items-center justify-center overflow-clip relative w-[20.88px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-4 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[29px] whitespace-nowrap" data-node-id="2163:4790">
                    S
                  </p>
                </div>
              </div>
            </div>
            <div className="flex h-[32.609px] items-center justify-center relative shrink-0 w-[21.981px]" data-node-id="2163:4791">
              <div className="-rotate-2 flex-none">
                <div className="bg-[#f5cf1f] content-stretch flex flex-col h-[31.9px] items-center justify-center overflow-clip relative w-[20.88px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-5 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[29px] whitespace-nowrap" data-node-id="2163:4792">
                    T
                  </p>
                </div>
              </div>
            </div>
            <div className="flex h-[32.609px] items-center justify-center relative shrink-0 w-[21.981px]" data-node-id="2163:4793">
              <div className="flex-none rotate-2">
                <div className="bg-[#9e2716] content-stretch flex flex-col h-[31.9px] items-center justify-center overflow-clip relative w-[20.88px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-2 leading-[normal] not-italic relative shrink-0 text-[29px] text-white whitespace-nowrap" data-node-id="2163:4794">
                    O
                  </p>
                </div>
              </div>
            </div>
            <div className="flex h-[32.949px] items-center justify-center relative shrink-0 w-[22.521px]" data-node-id="2163:4795">
              <div className="-rotate-3 flex-none">
                <div className="bg-[#1f6fff] content-stretch flex flex-col h-[31.9px] items-center justify-center overflow-clip relative w-[20.88px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-6 leading-[normal] not-italic relative shrink-0 text-[29px] text-white whitespace-nowrap" data-node-id="2163:4796">
                    R
                  </p>
                </div>
              </div>
            </div>
            <div className="flex h-[32.949px] items-center justify-center relative shrink-0 w-[22.521px]" data-node-id="2163:4797">
              <div className="flex-none rotate-3">
                <div className="bg-[#f8f1dc] content-stretch flex flex-col h-[31.9px] items-center justify-center overflow-clip relative w-[20.88px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-4 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[29px] whitespace-nowrap" data-node-id="2163:4798">
                    Y
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[42px] items-start pb-[42px] relative shrink-0 w-[382px]" data-node-id="2163:4799" data-name="Speech answers">
            <div className="bg-[#f5cf1f] border-3 border-[#0b0812] border-solid content-stretch drop-shadow-[7px_8px_0px_rgba(0,0,0,0.56)] flex flex-col gap-[22px] items-start p-[24px] relative shrink-0 w-[382px]" data-node-id="2163:4800" data-name="Submitted answer / 1">
              <p className="[word-break:break-word] design-font-3 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[10px] w-[334px]" data-node-id="2163:4801">
                01 / SUBMITTED ANSWER
              </p>
              <p className="[word-break:break-word] design-font-0 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[24px] w-[334px]" data-node-id="2163:4802">
                What brings you to HackAI? What would participating in HackAI mean to you?
              </p>
              <ProfileSubmittedResponseArea className="bg-white border border-[#9f93af] border-solid content-stretch flex flex-col h-[140px] items-start p-[16px] relative shrink-0 w-[334px]" />
              <p className="[word-break:break-word] design-font-1 leading-[normal] not-italic relative shrink-0 text-[#675c73] text-[13px] w-[334px]" data-node-id="2163:4804">
                Read-only response
              </p>
              <div className="absolute inset-[calc(99.5%+2.97px)_calc(81.68%+1.9px)_calc(-8.73%-3.52px)_calc(7.33%-2.56px)]" data-node-id="2165:4347" data-name="Speech bubble / paper tail">
                <div className="absolute inset-[-4.02%_-3.57%_-4.02%_0]">
                  <img alt="" className="block max-w-none size-full" src={imgSpeechBubblePaperTail} />
                </div>
              </div>
            </div>
            <div className="bg-[#dacdff] border-3 border-[#0b0812] border-solid content-stretch drop-shadow-[7px_8px_0px_rgba(0,0,0,0.56)] flex flex-col gap-[22px] items-start p-[24px] relative shrink-0 w-[382px]" data-node-id="2163:4805" data-name="Submitted answer / 2">
              <p className="[word-break:break-word] design-font-3 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[10px] w-[334px]" data-node-id="2163:4806">
                02 / SUBMITTED ANSWER
              </p>
              <p className="[word-break:break-word] design-font-0 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[24px] w-[334px]" data-node-id="2163:4807">
                What interests you about AI?
              </p>
              <ProfileSubmittedResponseArea className="bg-white border border-[#9f93af] border-solid content-stretch flex flex-col h-[140px] items-start p-[16px] relative shrink-0 w-[334px]" />
              <p className="[word-break:break-word] design-font-1 leading-[normal] not-italic relative shrink-0 text-[#675c73] text-[13px] w-[334px]" data-node-id="2163:4809">
                Read-only response
              </p>
              <div className="absolute inset-[calc(99.39%+2.96px)_calc(81.68%+1.9px)_calc(-8.62%-3.52px)_calc(7.33%-2.56px)]" data-node-id="2165:4348" data-name="Speech bubble / paper tail">
                <div className="absolute inset-[-4.96%_-3.57%_-4.96%_0]">
                  <img alt="" className="block max-w-none size-full" src={imgSpeechBubblePaperTail1} />
                </div>
              </div>
            </div>
            <div className="bg-[#f5d6c3] border-3 border-[#0b0812] border-solid content-stretch drop-shadow-[7px_8px_0px_rgba(0,0,0,0.56)] flex flex-col gap-[22px] items-start p-[24px] relative shrink-0 w-[382px]" data-node-id="2163:4810" data-name="Submitted answer / 3">
              <p className="[word-break:break-word] design-font-3 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[10px] w-[334px]" data-node-id="2163:4811">
                03 / SUBMITTED ANSWER
              </p>
              <p className="[word-break:break-word] design-font-0 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[24px] w-[334px]" data-node-id="2163:4812">
                What’s one cool project you’ve built?
              </p>
              <ProfileSubmittedResponseArea className="bg-white border border-[#9f93af] border-solid content-stretch flex flex-col h-[140px] items-start p-[16px] relative shrink-0 w-[334px]" />
              <p className="[word-break:break-word] design-font-1 leading-[normal] not-italic relative shrink-0 text-[#675c73] text-[13px] w-[334px]" data-node-id="2163:4814">
                Read-only response
              </p>
              <div className="absolute inset-[calc(99.45%+2.97px)_calc(81.68%+1.9px)_calc(-7.54%-3.45px)_calc(7.33%-2.56px)]" data-node-id="2165:4349" data-name="Speech bubble / paper tail">
                <div className="absolute inset-[-5.07%_-3.57%_-5.07%_0]">
                  <img alt="" className="block max-w-none size-full" src={imgSpeechBubblePaperTail2} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[#dacdff] border-3 border-[#0b0812] border-solid content-stretch flex flex-col gap-[22px] items-start overflow-clip p-[24px] relative shadow-[7px_8px_0px_0px_#f5cf1f] shrink-0 w-[382px]" data-node-id="2163:4815" data-name="Experience">
          <div className="absolute h-[85px] left-[243px] overflow-clip top-[3px] w-[130px]" data-node-id="2171:4373" data-name="Screen print / hatch corner">
            <div className="absolute inset-[0_-51.54%_0_-46.15%]" data-node-id="2171:4374" data-name="Group">
              <div className="absolute inset-[-1.07%_-0.46%]">
                <img alt="" className="block max-w-none size-full" src={imgGroup1} />
              </div>
            </div>
          </div>
          <div className="bg-[#1f6fff] content-stretch flex items-start overflow-clip px-[8px] py-[5px] relative shrink-0" data-node-id="2171:4392" data-name="Power file / printed label">
            <p className="[word-break:break-word] design-font-3 leading-[normal] not-italic relative shrink-0 text-[8px] text-white whitespace-nowrap" data-node-id="2171:4393">
              FIELD NOTES / ON FILE
            </p>
          </div>
          <p data-profile-title="text" role="heading" aria-level={2} aria-label="YOUR SUPERPOWERS" className="[word-break:break-word] design-font-2 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[29px] w-[334px]" data-node-id="2163:4816">
            YOUR SUPERPOWERS
          </p>
          <div className="content-stretch flex flex-col gap-[22px] items-start overflow-clip relative shrink-0 w-[334px]" data-node-id="2163:4817" data-name="Read-only fields">
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[334px]" data-node-id="2163:4818" data-name="Field row">
              <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[334px]" label="AI experience" value="Not provided" />
            </div>
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[334px]" data-node-id="2163:4823" data-name="Field row">
              <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[334px]" label="Hackathons attended" value="Not provided" />
            </div>
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[334px]" data-node-id="2163:4828" data-name="Field row">
              <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[334px]" label="Looking for internships or jobs?" value="Not provided" />
            </div>
          </div>
        </div>
        <div className="bg-[#f8f1dc] border-3 border-[#0b0812] border-solid content-stretch flex flex-col gap-[22px] items-start overflow-clip p-[24px] relative shadow-[7px_8px_0px_0px_#6a2bd9] shrink-0 w-[382px]" data-node-id="2163:4833" data-name="Event logistics">
          <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-[334px]" data-node-id="2171:4398" data-name="Mission / newspaper masthead">
            <p className="[word-break:break-word] design-font-3 leading-[normal] not-italic relative shrink-0 text-[#9e2716] text-[8px] whitespace-nowrap" data-node-id="2171:4399">
              EVENT FILE / VOL. 2027
            </p>
            <div className="h-0 relative shrink-0 w-[334px]" data-node-id="2171:4400" data-name="Line">
              <div className="absolute inset-[-2px_0_0_0]">
                <img alt="" className="block max-w-none size-full" src={imgLine} />
              </div>
            </div>
          </div>
          <p data-profile-title="text" role="heading" aria-level={2} aria-label="MISSION DETAILS" className="[word-break:break-word] design-font-2 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[30px] w-[334px]" data-node-id="2163:4834">
            MISSION DETAILS
          </p>
          <div className="content-stretch flex flex-col gap-[22px] items-start overflow-clip relative shrink-0 w-[334px]" data-node-id="2163:4835" data-name="Read-only fields">
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[334px]" data-node-id="2163:4836" data-name="Field row">
              <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[334px]" label="Team" value="Not provided" />
            </div>
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[334px]" data-node-id="2163:4841" data-name="Field row">
              <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[334px]" label="T-shirt size" value="Not provided" />
            </div>
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[334px]" data-node-id="2163:4846" data-name="Field row">
              <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[334px]" label="Dietary restrictions" value="Not provided" />
            </div>
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[334px]" data-node-id="2163:4851" data-name="Field row">
              <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[334px]" label="How you found us" value="Not provided" />
            </div>
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[334px]" data-node-id="2163:4856" data-name="Field row">
              <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[334px]" label="Workshop topics" value="Not provided" />
            </div>
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[334px]" data-node-id="2163:4861" data-name="Field row">
              <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[334px]" label="Anything else" value="Not provided" />
            </div>
          </div>
          <div className="absolute bg-[#1f6fff] h-[52px] left-[366px] top-[6px] w-[4px]" data-node-id="2171:4401" data-name="Issue stripe / blue ink" />
        </div>
        <div className="h-0 relative shrink-0 w-[382px]" data-node-id="2163:4866" data-name="Line">
          <div className="absolute inset-[-1px_0_0_0]">
            <img alt="" className="block max-w-none size-full" src={imgLine1} />
          </div>
        </div>
        <div className="[word-break:break-word] content-stretch flex gap-[16px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#f5cf1f] w-[382px]" data-node-id="2163:4867" data-name="Footer">
          <p className="design-font-2 relative shrink-0 text-[23px] w-[200px]" data-node-id="2163:4868">
            HACKAI / 2027
          </p>
          <p className="design-font-8 relative shrink-0 text-[9px] text-right w-[166px]" data-node-id="2169:4355">
            TO BE CONTINUED...
          </p>
        </div>
      </div>
    </div>
  );
}
export default function App() {
  const [scale, setScale] = useState(1);
  const [height, setHeight] = useState(6445.44287109375);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  useProfileTitleMotion(canvasRef);

  useEffect(() => {
    const stage = stageRef.current;
    const container = stage?.parentElement ?? stage;
    const content = canvasRef.current?.querySelector<HTMLElement>(
      '[data-name="Profile content"]',
    );

    const measure = () => {
      const width = container?.clientWidth || window.innerWidth;
      if (width > 0) {
        setScale(width / 430);
      }
      if (content) {
        setHeight(content.offsetTop + content.offsetHeight + 32);
      }
    };

    const resizeObserver = new ResizeObserver(measure);
    if (container) resizeObserver.observe(container);
    if (content) resizeObserver.observe(content);
    window.addEventListener("resize", measure);
    measure();

    return () => {
      window.removeEventListener("resize", measure);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className="profile-stage"
      style={{ width: 430 * scale, height: height * scale }}
    >
      <div
        ref={canvasRef}
        className="profile-canvas"
        style={{
          width: 430,
          height,
          transform: `scale(${scale})`,
        }}
      >
        <ProfileDesign />
      </div>
    </div>
  );
}