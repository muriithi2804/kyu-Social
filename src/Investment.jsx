import React from"react"
function Investment(){
    return(
        <div className="InvestmentBody">
                    <div>
                        <h4 className="investments_p">AMOUNT YOU WANT TO INVEST</h4>
                        <input placeholder="            Enter Amount in Ksh" className="Money_input"  />
                        <label className="PaymentMethod">payment Method</label>
                            
                             <select>
                            <option>Equity</option>
                             <option>Mpesa</option>
                              <option>Kenya Commercial Bank</option>
                               <option>Airtel Money</option>
                               <option>ABSA</option>
                               <option> COOPERATIVE</option>
                               <option>FAMILY BANK</option>
                               <option>SIDIAN</option>
                        </select><br></br>
                        
                       <button className="confirm_btn">Confirm</button>
                    </div>
                    <div></div>
        </div>
    )
}
export default Investment