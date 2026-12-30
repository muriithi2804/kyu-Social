import React, { useState } from "react";
import { GoogleLogin } from '@react-oauth/google';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend, ResponsiveContainer 
} from 'recharts';

// 1. Dynamic Financial Actions Form Component
function FinancialActionsForm({ mode, balance, onTransactionComplete }) {
  const [phone, setPhone] = useState('');
  const [amount, setAmount] = useState('');

  // Handle Safaricom STK Push Deposits via IntaSend
  const handleDeposit = () => {
    if (!window.IntaSend) {
      alert("Payment gateway script not loaded. Please ensure the CDN is in index.html.");
      return;
    }

    const intasend = new window.IntaSend({
      publicAPIKey: "ISPubKey_test_your_public_key_here", 
      live: false 
    });

    intasend.mpesa({
      amount: amount,
      phone_number: phone,
      api_ref: "Wallet_Deposit"
    })
    .on("COMPLETE", (results) => {
      console.log("Deposit Successful!", results);
      alert(`Successfully deposited KSH ${amount}`);
      onTransactionComplete('Deposit', parseFloat(amount));
    })
    .on("FAILED", (results) => console.log("Deposit Failed", results));
  };

  // Handle Withdrawals
  const handleWithdrawal = () => {
    const numericAmount = parseFloat(amount);
    if (!phone || !amount) {
      alert("Please enter both phone number and amount.");
      return;
    }
    if (numericAmount > balance) {
      alert("Insufficient funds for this withdrawal.");
      return;
    }
    
    // Process local balance deduction mock
    alert(`Withdrawal request of KSH ${amount} sent for processing to ${phone}`);
    onTransactionComplete('Withdrawal', numericAmount);
  };

  // Render view conditionally based on active action clicked
  if (mode === 'balance') {
    return (
      <div style={formContainerStyle}>
        <h4 style={{ color: '#333', margin: '0 0 10px 0' }}>Account Balance Status</h4>
        <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#2e7d32', margin: '0' }}>
          KSH {balance.toLocaleString()}
        </p>
      </div>
    );
  }

  return (
    <div style={formContainerStyle}>
      <h4 style={{ margin: '0 0 10px 0' }}>
        {mode === 'deposit' ? 'Lipa na M-Pesa (Deposit)' : 'Initiate M-Pesa Withdrawal'}
      </h4>
      <input 
        type="text"
        placeholder="2547XXXXXXXX" 
        value={phone}
        onChange={(e) => setPhone(e.target.value)} 
        style={inputStyle}
      />
      <input 
        type="number"
        placeholder="Amount (KSH)" 
        value={amount}
        onChange={(e) => setAmount(e.target.value)} 
        style={inputStyle}
      />
      {mode === 'deposit' ? (
        <button onClick={handleDeposit} style={{ ...buttonStyle, backgroundColor: "green" }}>
          Deposit Now
        </button>
      ) : (
        <button onClick={handleWithdrawal} style={{ ...buttonStyle, backgroundColor: "#d32f2f" }}>
          Withdraw Now
        </button>
      )}
    </div>
  );
}

// 2. Chart Mock Data Setup
const chartData = [
  { month: 'Jan', Deposit: 4000, withdraw: 2400 },
  { month: 'Feb', Deposit: 3000, withdraw: 1398 },
  { month: 'Mar', Deposit: 2000, withdraw: 9800 },
  { month: 'Apr', Deposit: 2780, withdraw: 3908 },
  { month: 'May', Deposit: 1890, withdraw: 4800 },
  { month: 'Jun', Deposit: 2390, withdraw: 3800 },
  { month: 'Jul', Deposit: 3490, withdraw: 4300 },
];

// 3. Analytics Chart Layout
function AnalyticsChart() {
  return (
    <div style={{ width: '100%', height: "350px", marginTop: '20px' }}>
      <h3 style={{ fontFamily: 'sans-serif', color: '#333' }}>
        Financial Performance (YTD)
      </h3>
      <ResponsiveContainer width="100%" height="90%">
        <LineChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
          <XAxis dataKey="month" stroke="#666" />
          <YAxis stroke="#666" />
          <Tooltip contentStyle={{ backgroundColor: '#fff', borderRadius: '4px' }} />
          <Legend layout="horizontal" verticalAlign="top" align="right" />
          <Line type="monotone" dataKey="Deposit" stroke="#8884d8" strokeWidth={3} activeDot={{ r: 8 }} />
          <Line type="monotone" dataKey="withdraw" stroke="#82ca9d" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

// 4. Avatar Image Picker Layout
function ImageUploader() {
  const [imgsrc, setImagesrc] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImagesrc(URL.createObjectURL(file));
    }
  };

  return (
    <div className="ProfilePicture">
      <label htmlFor="filepicker" style={{ cursor: 'pointer' }}>
        +
        <input id="filepicker" type="file" accept="image/*" onChange={handleImageChange} style={{ display: 'none' }} />
      </label>
      {imgsrc && <img className="profilepicture" src={imgsrc} alt="Profile" style={{ width: '100px', height: '100px', display: 'block', marginTop: '10px' }} />}
    </div>
  );
}

// 5. Native Login Verifications
const verifyTokenOnBackend = (token) => console.log("Token sent to backend:", token);
const handleSuccess = (res) => verifyTokenOnBackend(res.credential);
const handleError = () => console.error('Google Verification Failed');

// 6. Main Unified Profile Dashboard Component
function ProfileDashboard() {
  const [activeTab, setActiveTab] = useState(null); // Values: null, 'deposit', 'withdraw', 'balance'
  const [balance, setBalance] = useState(12500); // Tracks real state balance locally
  const [history, setHistory] = useState([
    { type: 'Deposit', amount: 4000, date: '2026-09-15' },
    { type: 'Withdrawal', amount:0, date: '2026-09-18' }
  ]);

  // Unified callback to modify dashboard state values dynamically
  const handleTransaction = (type, amount) => {
    if (type === 'Deposit') {
      setBalance(prev => prev + amount);
    } else {
      setBalance(prev => prev - amount);
    }
    setHistory(prev => [{ type, amount, date: new Date().toISOString().split('T')[0] }, ...prev]);
    setActiveTab('balance'); 
  };

  return (
    <div className="profileBody">
      <div className="ProfileDashboard">
        <ImageUploader />
        <div className="UserId"><p className="User_p">UserID: 12345</p></div>
        <div className="Username"><p className="User_p">UserName: John Doe</p></div>
        <div className="Login"><GoogleLogin onSuccess={handleSuccess} onError={handleError} /></div>
      </div>

      <div className="money_top">
        <div className="MoneyDashboard">
          <div className="BalanceDashBoard">
            <p className={`User_k ${activeTab === 'deposit' ? 'active' : ''}`} onClick={() => setActiveTab('deposit')} style={clickableTabStyle}>
              Deposit
            </p>
          </div>
          <div className="Deposit">
            <p className={`User_k ${activeTab === 'withdraw' ? 'active' : ''}`} onClick={() => setActiveTab('withdraw')} style={clickableTabStyle}>
              Withdraw
            </p>
          </div>
          <div className="Withdraw">
            <p className={`User_k ${activeTab === 'balance' ? 'active' : ''}`} onClick={() => setActiveTab('balance')} style={clickableTabStyle}>
              Balance
            </p>
          </div>

          {activeTab && (
            <FinancialActionsForm 
              mode={activeTab} 
              balance={balance} 
              onTransactionComplete={handleTransaction} 
            />
          )}

          <div className="DataVisualization">
            <AnalyticsChart />
          </div>
        </div>

        <div className="transcationSquare">
          <h2 style={{color:"white"}}>TRANSACTION HISTORY</h2>
          <div className="Announcements" style={{ maxHeight: '200px', overflowY: 'auto', padding: '10px' }}>
            {history.map((tx, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0' }}>
                <span style={{ color: tx.type === 'Deposit' ? 'green' : 'red', fontWeight: 'bold' }}>{tx.type}</span>
                <span>KSH {tx.amount}</span>
                <span style={{ color: '#888', fontSize: '12px' }}>{tx.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const formContainerStyle = { marginTop: '15px', padding: '15px', border: '1px solid #ccc', borderRadius: '6px', marginLeft: "40px", backgroundColor: '#fafafa' };
const inputStyle = { marginRight: '8px', padding: '6px', borderRadius: '4px', border: '1px solid #bbb' };
const buttonStyle = { padding: '6px 14px', cursor: 'pointer', color: 'white', border: 'none', borderRadius: '4px', fontWeight: 'bold' };
const clickableTabStyle = { cursor: 'pointer', padding: '10px', fontWeight: 'bold'};

export default ProfileDashboard;
