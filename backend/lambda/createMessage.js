const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand } = require('@aws-sdk/lib-dynamodb');
const { v4: uuidv4 } = require('uuid');
const { validateMessage } = require('./validation');

// Initialize DynamoDB client
const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

// Get table name from environment variable
const TABLE_NAME = process.env.MESSAGES_TABLE_NAME || 'BusinessCardMessages';

/**
 * Lambda handler for creating messages
 * Requirements: 2.3, 2.4, 4.5, 5.1, 5.2
 * 
 * @param {Object} event - API Gateway event
 * @returns {Object} API Gateway response
 */
async function handler(event) {
  try {
    // Parse incoming API Gateway event
    let body;
    try {
      body = JSON.parse(event.body || '{}');
    } catch (parseError) {
      return {
        statusCode: 400,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*'
        },
        body: JSON.stringify({
          success: false,
          error: 'Invalid JSON in request body'
        })
      };
    }

    const { text } = body;

    // Validate message text using validation logic
    const validation = validateMessage(text);
    if (!validation.valid) {
      return {
        statusCode: 400,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*'
        },
        body: JSON.stringify({
          success: false,
          error: validation.error
        })
      };
    }

    // Generate UUID for messageId
    const messageId = uuidv4();

    // Create timestamp
    const timestamp = Date.now();

    // Prepare message object
    const message = {
      messageId,
      text,
      timestamp
    };

    // Store message in DynamoDB
    const command = new PutCommand({
      TableName: TABLE_NAME,
      Item: message
    });

    await docClient.send(command);

    // Return appropriate success response
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      },
      body: JSON.stringify({
        success: true,
        messageId
      })
    };

  } catch (error) {
    // Log error for debugging
    console.error('Error creating message:', error);

    // Return appropriate error response
    return {
      statusCode: 500,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      },
      body: JSON.stringify({
        success: false,
        error: 'Internal server error'
      })
    };
  }
}

module.exports = { handler };
