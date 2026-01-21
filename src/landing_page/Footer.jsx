import React from 'react';

function Footer() {
    return (
        <footer className='border-top' style={{ backgroundColor: "rgb(250, 250, 250)" }}>
            <div className='container mt-5'>
                <div className='row mt-5'>
                    <div className='col'>
                        <img src="media/images/logo.svg" alt="Logo" style={{ width: "60%" }} />
                        <p className='mt-3 fs-6'>
                            &copy; © 2010 - 2025, Zerodha Broking Ltd.

All rights reserved.
                        </p>
                    </div>
                    <div className='col'>
                        <p>Account</p>
                        <a href='' className='text-decoration-none'>Open demat account</a>
                        <br />
                        <a href='' className='text-decoration-none'>Minor demat account</a>
                        <br />
                        <a href='' className='text-decoration-none'>NRI demat account</a>
                        <br />
                        <a href='' className='text-decoration-none'>Commodity</a>
                        <br />
                        <a href='' className='text-decoration-none'>Dematerialisation</a>
                        <br />
                        <a href='' className='text-decoration-none'>Fund transfer</a>
                        <br />
                        <a href='' className='text-decoration-none'>MTF</a>
                        <br />
                        <a href='' className='text-decoration-none'>Referral program</a>
                        <br />
                    </div>
                    <div className='col '>
                        <p>Support</p>
                        <a href='' className='text-decoration-none'>Contact us</a>
                        <br />
                        <a href='' className='text-decoration-none'>Support portal</a>
                        <br />
                        <a href='' className='text-decoration-none'>How to file a complaint?</a>
                        <br />
                        <a href='' className='text-decoration-none'>Status of your complaints</a>
                        <br />
                        <a href='' className='text-decoration-none'>Bulletin</a>
                        <br />
                        <a href='' className='text-decoration-none'>Circular</a>
                        <br />
                        <a href='' className='text-decoration-none'>Z-Connect blog</a>
                        <br />
                        <a href='' className='text-decoration-none'>Downloads</a>
                        <br />
                    </div>
                    <div className='col '>
                        <p>Company</p>
                        <a href='' className='text-decoration-none'>About</a>
                        <br />
                        <a href='' className='text-decoration-none'>Philosophy</a>
                        <br />
                        <a href='' className='text-decoration-none'>Press & media</a>
                        <br />
                        <a href='' className='text-decoration-none'>Careers</a>
                        <br />
                        <a href='' className='text-decoration-none'>Zerodha Cares (CSR)</a>
                        <br />
                        <a href='' className='text-decoration-none'>Zerodha.tech</a>
                        <br />
                        <a href='' className='text-decoration-none'>Open source</a>
                        <br />
                    </div>
                    <div className='col '>
                        <p>Quick links</p>
                        <a href='' className='text-decoration-none'>Upcoming IPOs</a>
                        <br />
                        <a href='' className='text-decoration-none'>Brokerage charges</a>
                        <br />
                        <a href='' className='text-decoration-none'>Market holidays</a>
                        <br />
                        <a href='' className='text-decoration-none'>Economic calendar</a>
                        <br />
                        <a href='' className='text-decoration-none'>Calculators</a>
                        <br />
                        <a href='' className='text-decoration-none'>Markets</a>
                        <br />
                        <a href='' className='text-decoration-none'>Sectors</a>
                        <br />
                    </div>
                </div>
                <div className='mt-5 text-muted' style={{ fontSize: "11px" }}>
                    <p>Zerodha Broking Ltd.: Member of NSE, BSE​ &​ MCX – SEBI Registration no.: INZ000031633 CDSL/NSDL: Depository services through Zerodha Broking Ltd. – SEBI Registration no.: IN-DP-431-2019 Registered Address: Zerodha Broking Ltd., #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any complaints pertaining to securities broking please write to <a className='text-decoration-none' href=''>complaints@zerodha.com</a>, for DP related to <a href='' className='text-decoration-none'>dp@zerodha.com</a>. Please ensure you carefully read the Risk Disclosure Document as prescribed by SEBI | ICF</p>

                    <p>Procedure to file a complaint on <a href='' className='text-decoration-none'>SEBI SCORES</a>: Register on SCORES portal. Mandatory details for filing complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits: Effective Communication, Speedy redressal of the grievances</p>

                    <p><a href='' className='text-decoration-none'>Smart Online Dispute Resolution</a> | <a href='' className='text-decoration-none'>Grievances Redressal Mechanism</a></p>

                    <p>Investments in securities market are subject to market risks; read all the related documents carefully before investing.</p>

                    <p>Attention investors: 1) Stock brokers can accept securities as margins from clients only by way of pledge in the depository system w.e.f September 01, 2020. 2) Update your e-mail and phone number with your stock broker / depository participant and receive OTP directly from depository on your e-mail and/or mobile number to create pledge. 3) Check your securities / MF / bonds in the consolidated account statement issued by NSDL/CDSL every month.</p>

                    <p>India's largest broker based on networth as per NSE. <a href='' className='text-decoration-none'>NSE broker factsheet</a></p>

                    <p>"Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs with your stock brokers. Receive information of your transactions directly from Exchange on your mobile/email at the end of the day. Issued in the interest of investors. KYC is one time exercise while dealing in securities markets - once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the same process again when you approach another intermediary." Dear Investor, if you are subscribing to an IPO, there is no need to issue a cheque. Please write the Bank account number and sign the IPO application form to authorize your bank to make payment in case of allotment. In case of non allotment the funds will remain in your bank account. As a business we don't give stock tips, and have not authorized anyone to trade on behalf of others. If you find anyone claiming to be part of Zerodha and offering such services, please <a href='' className='text-decoration-none'>create a ticket here</a>.</p>

                    <p>*Customers availing insurance advisory services offered by Ditto (Tacterial Consulting Private Limited | IRDAI Registered Corporate Agent (Composite) License No CA0738) will not have access to the exchange investor grievance redressal forum, SEBI SCORES/ODR, or arbitration mechanism for such products.</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;