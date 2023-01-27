/*process.env.NODE_ENV = 'test';
import chai, { request } from 'chai';
import chaiHttp = require('chai-http');
import * as app from '../backendServer';
import { sample_users } from '../data';
import { User, UserModel } from '../model/usermodel';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import sinon = require('sinon');
import { FoodItemModel } from '../model/foodmodel';

const expect = chai.expect;
const should = chai.should();

chai.use(chaiHttp);

describe('Backend Testing', () => {
    it('requesting srever', (done) => {
        chai.request(app)
        done();
    });    
})

//user unit testing
describe('Testing seed route', () => {
    it('should not create users if already existing', async () => {
        const userCountBefore = await UserModel.countDocuments();
        await UserModel.create(sample_users);
        const userCountAfter = await UserModel.countDocuments();
        expect(userCountBefore).to.equal(userCountAfter);
    });
    it('should create users if not existing', async () => {
        const userCountBefore = await UserModel.countDocuments();
        await UserModel.create(sample_users);
        const userCountAfter = await UserModel.countDocuments();
        expect(userCountBefore).to.not.equal(userCountAfter);
    });


});


describe('POST /loginpage', () => {
    it('should return token if valid credentials are provided', async () => {
      let user = {
        email: 'mveifvmrk@gmail.com',
        password: 'enteremail'
      }
      await UserModel.findOne({email: user.email}, (err, user) => {
        if (!err && user) {
          bcrypt.compare(user.password, user.password, (err, same) => {
            if (same) {
              chai.request(app)
                .post('/loginpage')
                .send(user)
                .end((err, res) => {
                  res.should.have.status(200);
                  res.body.should.have.property('token');
                });
            }
          })
        }
      })
    });
    it('should return an error if invalid credentials are provided', async () => {
      let user = {
        email: 'mveifvmrk@gmail.com',
        password: 'password123'
      }
      await UserModel.findOne({email: user.email}, (err, user) => {
        if (!err && user) {
          bcrypt.compare(user.password, user.password, (err, same) => {
            if (same) {
              chai.request(app)
                .post('/loginpage')
                .send(user)
                .end((err, res) => {
                  res.should.have.status(400);
                  res.body.should.have.property('error');
                });
            }
          })
        }
      })
    });
  });

  describe('POST /registerpage', () => {
    it('should register a new user', async () => {
      const newUser = {
        username: 'email',
        email: 'email@gmail.com',
        password: 'enteremail',
        useraddress: 'pokbpokrgbm'
      }
  
      const response = await chai.request(app).post('/registerpage').send(newUser);
      expect(response.status).to.equal(200);
      expect(response.body).to.have.property('token');
    });
  
    it('should not register a new user with existing email', async () => {
      const newUser = {
        username: 'fmergmergokt',
        email: 'mveifvmrk@gmail.com',
        password: 'enteremail',
        useraddress: '5/6/Sri Lanka'
      };
  
      const existingUser = await UserModel.create(newUser);
  
      const response = await chai.request(app).post('/registerpage').send(existingUser);
      expect(response.status).to.equal(400);
      expect(response.text).to.equal('You have already an account');
    });
  });

  describe('tokenResponse', () => {
    it('should return a valid token', () => {
        const user = {
            id: '63a25fb2bf8cf81b2861fec9',
            email: 'mveifvmrk@gmail.com',
            username: 'fmergmergokt',
            useraddress: '5/6/Sri Lanka',
            userisAdmin: false
        };

        const token = jwt.sign({
            id: user.id, 
            email: user.email, 
            userisAdmin: user.userisAdmin
        }, process.env.JWTTOKEN, {
            expiresIn: '50d'
        });

        const result = {
            id: user.id,
            email: user.email,
            username: user.username,
            useraddress: user.useraddress,
            userisAdmin: user.userisAdmin,
            token: token
        };

        expect(token).to.be.a('string');
    });
});*/
