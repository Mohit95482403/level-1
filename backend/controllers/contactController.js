import mongoose from 'mongoose';
import Contact from '../models/Contact.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Basic input sanitizer: ensures string type, trims whitespace,
 * and strips angle brackets to help prevent XSS payloads.
 */
function sanitizeInput(value) {
  if (typeof value !== 'string') {
    return '';
  }
  return value.replace(/[<>]/g, '').trim();
}

/**
 * Validate and sanitize contact form fields.
 * Returns { errors, sanitizedData }.
 */
function validateContactPayload(body) {
  const name = sanitizeInput(body.name);
  const email = sanitizeInput(body.email).toLowerCase();
  const subject = sanitizeInput(body.subject);
  const message = sanitizeInput(body.message);

  const errors = {};

  if (!name) {
    errors.name = 'Name is required.';
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  } else if (name.length > 100) {
    errors.name = 'Name cannot exceed 100 characters.';
  }

  if (!email) {
    errors.email = 'Email is required.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please provide a valid email address.';
  }

  if (!subject) {
    errors.subject = 'Subject is required.';
  } else if (subject.length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  } else if (subject.length > 150) {
    errors.subject = 'Subject cannot exceed 150 characters.';
  }

  if (!message) {
    errors.message = 'Message is required.';
  } else if (message.length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  } else if (message.length > 2000) {
    errors.message = 'Message cannot exceed 2000 characters.';
  }

  return {
    errors,
    sanitizedData: { name, email, subject, message },
  };
}

/**
 * @desc    Save a new contact form submission in MongoDB
 * @route   POST /api/contact
 * @access  Public
 */
export async function submitContact(req, res, next) {
  try {
    if (!req.body || typeof req.body !== 'object' || Object.keys(req.body).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Request body cannot be empty.',
      });
    }

    const { errors, sanitizedData } = validateContactPayload(req.body);

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed. Please check your input.',
        errors,
      });
    }

    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: 'Database service is unavailable. Please try again later.',
      });
    }

    const savedContact = await Contact.create(sanitizedData);

    return res.status(201).json({
      success: true,
      message: 'Contact message submitted successfully',
      data: {
        id: savedContact._id,
        name: savedContact.name,
        email: savedContact.email,
        subject: savedContact.subject,
        message: savedContact.message,
        createdAt: savedContact.createdAt,
      },
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Validation failed. Please check your input.',
      });
    }
    return next(error);
  }
}

/**
 * @desc    Retrieve all saved contact messages (newest first)
 * @route   GET /api/contact
 * @access  Private (Admin only via requireAdmin middleware)
 */
export async function getContacts(req, res, next) {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: 'Database service is unavailable. Please try again later.',
      });
    }

    const contacts = await Contact.find().sort({ createdAt: -1 }).lean();

    return res.status(200).json({
      success: true,
      count: contacts.length,
      data: contacts,
    });
  } catch (error) {
    return next(error);
  }
}
