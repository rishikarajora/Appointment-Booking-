require("dotenv/config");
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
const { createTransaction, getFinanceData, deleteTransaction, updateTransaction } = require("./infra/sql-transactions-repo");
const { countPartitionsOptimized } = require("./partitionArray");

app.use(express.json());
app.use(express.static(`${__dirname}/public`));

app.get('/transactions', async (req, res) => {
    const financeData = await getFinanceData();
    res.send(financeData);
});

app.post('/transactions', async (req, res) => {
    const transactionData = req.body;
    await createTransaction(transactionData);
    res.status(201).send(transactionData);
});

app.delete('/transactions/:id', async (req, res) => {
    const transactionId = req.params.id;
    await deleteTransaction(transactionId);
    res.status(200).send('Resource deleted');
});

app.put('/transactions/:id', async (req, res) => {
    const transactionData = req.body;
    await updateTransaction(transactionData);
    res.status(200).send(transactionData);
});

// Array partition endpoint
app.post('/partition', (req, res) => {
    try {
        const { nums, k } = req.body;
        
        // Validation
        if (!Array.isArray(nums) || nums.length < 2) {
            return res.status(400).json({ 
                error: 'nums must be an array with at least 2 elements' 
            });
        }
        
        if (typeof k !== 'number' || k < 0) {
            return res.status(400).json({ 
                error: 'k must be a non-negative number' 
            });
        }
        
        const result = countPartitionsOptimized(nums, k);
        res.json({ 
            nums, 
            k, 
            result,
            description: `Number of valid partitions: ${result}`
        });
    } catch (error) {
        res.status(500).json({ 
            error: 'Internal server error', 
            message: error.message 
        });
    }
});

app.listen(port, () => {
    console.log(`Server running on port http://localhost:${port}`);
});

//--restart-railway-flag
