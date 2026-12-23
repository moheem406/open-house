const Listing = require('../models/listing')

const create = async (req, res) => {
    try {
        const foundListing = await Listing.findById(req.params.listingId)
        if (!foundListing) {
            return res.render('error.ejs', { message: 'Listing not found.' })
        }

        if (!foundListing.owner) {
            return res.render('error.ejs', { message: 'This listing needs an owner first.' })
        }
    if (!req.session.user) {
        return res.render('error.ejs', { message: 'You must be logged in to ask a question.' })
    }
    req.body.author = req.session.user._id

    foundListing.questions.push(req.body)
    await foundListing.save()
    res.redirect(`/listings/${req.params.listingId}`)
        res.redirect(`/listings/${req.params.listingId}`)
    } catch (err) {
        console.error(err)
        res.render('error.ejs', { message: 'Database error occurred.' })
    }
}

module.exports = { create, }
